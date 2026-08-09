/**
 * The photo wall — a real, shared archive backed by Supabase. Every
 * curated slot is a live upload control: whoever taps it picks a
 * photo from their phone, it uploads straight to the `rayos-photos`
 * storage bucket, and a row lands in the `photos` table. Every other
 * visitor sees it appear via a realtime subscription — no refresh
 * needed, live during the event as much as before it.
 *
 * There's no cap of 14: once the curated slots fill in, a permanent
 * "add another" tile keeps accepting photos, each one appended to
 * the wall as an extra tile with its own generated position — an
 * ever-growing archive rather than a fixed gallery.
 */
import { useEffect, useMemo, useState } from "react";
import { CONFIG, ACCENT_CYCLE, type Accent } from "@/config";
import { useLang } from "@/context/LanguageContext";
import { useInView } from "@/hooks/useInView";
import { ObjectPlaceholder } from "@/components/ObjectPlaceholder";
import { supabase, PHOTOS_BUCKET } from "@/lib/supabaseClient";
import { mulberry32 } from "@/lib/prng";

interface PhotoRow {
  id: string;
  slot_key: string | null;
  storage_path: string;
  created_at: string;
}

const CURATED_KEYS = new Set(CONFIG.objects.map((o) => o.key));
const EXTRA_UPLOADER_KEY = "extra";

function accentFor(index: number): Accent {
  // Rare, deliberate brightness — never more than one in five, never
  // tied to what an object depicts.
  if (index % 5 === 4) return "signal";
  return ACCENT_CYCLE[index % ACCENT_CYCLE.length];
}

function publicUrlFor(path: string): string {
  return supabase.storage.from(PHOTOS_BUCKET).getPublicUrl(path).data.publicUrl;
}

/** A stable, scattered desktop position for an "extra" photo, derived
 *  from its own row id — so it looks hand-placed without anyone
 *  having to hand-place it, and stays put across reloads. */
function extraPosition(id: string) {
  let seed = 0;
  for (let i = 0; i < id.length; i++) seed = (seed * 31 + id.charCodeAt(i)) >>> 0;
  const rand = mulberry32(seed || 1);
  return {
    x: 4 + rand() * 80,
    y: rand() * 78,
    w: 12 + rand() * 9,
    rotate: -6 + rand() * 12,
    z: 2 + Math.floor(rand() * 3),
  };
}

export function MaterialsCollage() {
  const { t } = useLang();
  const { ref, inView } = useInView<HTMLDivElement>();
  const [photos, setPhotos] = useState<PhotoRow[]>([]);
  const [uploadingKeys, setUploadingKeys] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let cancelled = false;

    supabase
      .from("photos")
      .select("*")
      .order("created_at", { ascending: true })
      .then(({ data }) => {
        if (!cancelled && data) setPhotos(data as PhotoRow[]);
      });

    // Live updates: when anyone (on any device) adds a photo, it
    // appears here too, without a reload — important during the
    // event itself, not just beforehand.
    const channel = supabase
      .channel("photos-wall")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "photos" },
        (payload) => {
          const row = payload.new as PhotoRow;
          setPhotos((prev) => (prev.some((p) => p.id === row.id) ? prev : [...prev, row]));
        }
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, []);

  const latestBySlot = useMemo(() => {
    const map: Record<string, PhotoRow> = {};
    for (const row of photos) {
      if (row.slot_key && CURATED_KEYS.has(row.slot_key)) map[row.slot_key] = row;
    }
    return map;
  }, [photos]);

  const extras = useMemo(
    () => photos.filter((row) => !row.slot_key || !CURATED_KEYS.has(row.slot_key)),
    [photos]
  );

  async function uploadPhoto(key: string, file: File) {
    setUploadingKeys((prev) => ({ ...prev, [key]: true }));
    try {
      const ext = file.name.includes(".") ? file.name.split(".").pop() : "jpg";
      const folder = key === EXTRA_UPLOADER_KEY ? "extra" : key;
      const path = `${folder}/${crypto.randomUUID()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from(PHOTOS_BUCKET)
        .upload(path, file, { contentType: file.type || "image/jpeg" });
      if (uploadError) throw uploadError;

      const { data: inserted, error: insertError } = await supabase
        .from("photos")
        .insert({ slot_key: key === EXTRA_UPLOADER_KEY ? null : key, storage_path: path })
        .select()
        .single();
      if (insertError) throw insertError;

      setPhotos((prev) =>
        prev.some((p) => p.id === inserted.id) ? prev : [...prev, inserted as PhotoRow]
      );
    } catch (err) {
      console.error("Photo upload failed:", err);
      window.alert(t.materials.uploadError);
    } finally {
      setUploadingKeys((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  return (
    <section
      id="materials"
      aria-labelledby="materials-heading"
      className="relative border-t border-ink/10 bg-paper px-[5vw] py-20 sm:py-28"
    >
      <div className="mb-10 flex items-baseline gap-4 sm:mb-14">
        <span className="font-mono text-xs tracking-[0.2em] text-ink/45">{t.materials.index}</span>
        <h2 id="materials-heading" className="font-display text-3xl sm:text-4xl">
          {t.materials.title}
        </h2>
      </div>
      <p className="mb-8 max-w-md font-sans text-sm text-ink/70 sm:mb-12">{t.materials.cta}</p>

      <div
        ref={ref}
        className={`materials-canvas reveal grid grid-cols-2 gap-3 sm:grid-cols-none sm:gap-0 ${
          inView ? "is-visible" : ""
        }`}
      >
        {CONFIG.objects.map((obj, i) => {
          const accent = accentFor(i);
          const row = latestBySlot[obj.key];
          return (
            <div
              key={obj.key}
              className="collage-item"
              style={{
                ["--x" as string]: `${obj.x}%`,
                ["--y" as string]: `${obj.y}%`,
                ["--w" as string]: `${obj.w}%`,
                ["--r" as string]: `${obj.rotate}deg`,
                zIndex: obj.z,
              }}
            >
              <ObjectPlaceholder
                objKey={obj.key}
                kind={obj.kind}
                accent={accent}
                kindLabel={t.kindLabels[obj.kind]}
                addLabel={t.materials.addLabel}
                changeLabel={t.materials.changeLabel}
                uploadingLabel={t.materials.uploadingLabel}
                photoSrc={row ? publicUrlFor(row.storage_path) : null}
                uploading={!!uploadingKeys[obj.key]}
                onPick={(file) => uploadPhoto(obj.key, file)}
              />
            </div>
          );
        })}

        {extras.map((row) => {
          const pos = extraPosition(row.id);
          return (
            <div
              key={row.id}
              className="collage-item"
              style={{
                ["--x" as string]: `${pos.x}%`,
                ["--y" as string]: `${pos.y}%`,
                ["--w" as string]: `${pos.w}%`,
                ["--r" as string]: `${pos.rotate}deg`,
                zIndex: pos.z,
              }}
            >
              <ObjectPlaceholder
                objKey={row.id}
                kind="photo"
                accent="signal"
                kindLabel={t.kindLabels.photo}
                addLabel={t.materials.addLabel}
                changeLabel={t.materials.changeLabel}
                uploadingLabel={t.materials.uploadingLabel}
                photoSrc={publicUrlFor(row.storage_path)}
                readOnly
              />
            </div>
          );
        })}

        <div
          className="collage-item"
          style={{
            ["--x" as string]: "42%",
            ["--y" as string]: "88%",
            ["--w" as string]: "16%",
            ["--r" as string]: "-2deg",
            zIndex: 5,
          }}
        >
          <ObjectPlaceholder
            objKey={EXTRA_UPLOADER_KEY}
            kind="index"
            accent="denim"
            kindLabel={t.materials.moreLabel}
            addLabel={t.materials.moreLabel}
            changeLabel={t.materials.changeLabel}
            uploadingLabel={t.materials.uploadingLabel}
            photoSrc={null}
            uploading={!!uploadingKeys[EXTRA_UPLOADER_KEY]}
            onPick={(file) => uploadPhoto(EXTRA_UPLOADER_KEY, file)}
          />
        </div>
      </div>
    </section>
  );
}
