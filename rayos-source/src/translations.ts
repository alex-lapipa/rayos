/**
 * TRANSLATIONS
 * ------------------------------------------------------------
 * Spanish is the default language. Every string a visitor can
 * read lives here. Anything wrapped in [ ] is a neutral
 * placeholder meant to be replaced with real copy — nothing
 * editorial, emotional or biographical has been written in, and
 * nothing here groups content by subject.
 */

import type { ObjectKind } from "@/config";

export type Lang = "es" | "en";

export interface Translation {
  meta: { title: string };
  langToggle: { label: string };
  skipLink: string;
  opening: { kicker: string; scrollCue: string };
  interruption: { label: string };
  kindLabels: Record<ObjectKind, string>;
  materials: {
    index: string;
    title: string;
    cta: string;
    addLabel: string;
    changeLabel: string;
    uploadingLabel: string;
    uploadError: string;
    moreLabel: string;
  };
  dayplan: {
    index: string;
    title: string;
    labels: Record<string, string>;
    eclipseTitle: string;
    eclipseFields: Record<string, string>;
    tbd: string;
  };
  info: {
    index: string;
    title: string;
    venue: string;
    address: string;
    map: string;
    mapPlaceholder: string;
    transport: string;
    accessibility: string;
    contact: string;
    deadline: string;
    tbd: string;
  };
  rsvp: {
    index: string;
    title: string;
    name: string;
    namePlaceholder: string;
    attendance: string;
    attendanceOptions: { yes: string; no: string; maybe: string };
    guests: string;
    dietary: string;
    dietaryPlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    musicSlot: string;
    musicDetail: string;
    musicDetailPlaceholder: string;
    submit: string;
    submitting: string;
    statusOk: string;
    statusError: string;
    privacyNote: string;
  };
  footer: { privacyNote: string };
}

const kindLabels_es: Record<ObjectKind, string> = {
  photo: "Foto",
  fragment: "Fragmento",
  plate: "Plancha",
  print: "Estampa",
  index: "Hoja",
};
const kindLabels_en: Record<ObjectKind, string> = {
  photo: "Photo",
  fragment: "Fragment",
  plate: "Plate",
  print: "Print",
  index: "Sheet",
};

export const TRANSLATIONS: Record<Lang, Translation> = {
  es: {
    meta: { title: "RAYOS · 50 · 12.08.2026 (privado)" },
    skipLink: "Ir al contenido",
    langToggle: { label: "Idioma" },
    opening: {
      kicker: "Página privada — no indexada",
      scrollCue: "Desplazar",
    },
    interruption: { label: "Alineación" },
    kindLabels: kindLabels_es,
    materials: {
      index: "02",
      title: "Las fotos",
      cta: "Click aquí y añade la foto que te dé la gana. Eso sí, que tenga que ver con David.",
      addLabel: "Añadir",
      changeLabel: "Cambiar",
      uploadingLabel: "Subiendo…",
      uploadError: "No se ha podido subir la foto — inténtalo de nuevo.",
      moreLabel: "Añadir otra",
    },
    dayplan: {
      index: "03",
      title: "Horario",
      labels: {
        vermouth: "Vermut",
        lunch: "Comida",
        freestyle: "Sesión libre",
        programmed: "Música programada",
      },
      eclipseTitle: "Eclipse — horas por confirmar",
      eclipseFields: {
        partialStart: "Inicio parcial",
        totalStart: "Inicio totalidad",
        maximum: "Máximo",
        totalEnd: "Fin totalidad",
        partialEnd: "Fin parcial",
      },
      tbd: "[Por confirmar]",
    },
    info: {
      index: "04",
      title: "Información",
      venue: "Lugar",
      address: "Dirección",
      map: "Mapa",
      mapPlaceholder: "[Mapa — se activa al confirmar la dirección]",
      transport: "Cómo llegar",
      accessibility: "Accesibilidad",
      contact: "Contacto",
      deadline: "Límite para responder",
      tbd: "[Por confirmar]",
    },
    rsvp: {
      index: "05",
      title: "Confirmar asistencia",
      name: "Nombre",
      namePlaceholder: "Nombre y apellidos",
      attendance: "¿Vienes?",
      attendanceOptions: { yes: "Sí", no: "No", maybe: "Todavía no lo sé" },
      guests: "Número de acompañantes",
      dietary: "Necesidades dietéticas o alérgenas",
      dietaryPlaceholder: "Indícalas aquí, si las hay",
      contactLabel: "Email o teléfono de contacto",
      contactPlaceholder: "Para confirmaciones o cambios",
      musicSlot: "Quiero pedir un turno en la sesión libre",
      musicDetail: "Formato / duración aproximada",
      musicDetailPlaceholder: "Ej.: 30 min",
      submit: "Enviar",
      submitting: "Enviando…",
      statusOk: "Respuesta registrada. ¡Gracias!",
      statusError: "No se ha podido enviar — inténtalo de nuevo en un momento.",
      privacyNote: "Solo la organización ve tus respuestas.",
    },
    footer: {
      privacyNote: "Página privada. No indexada. No compartir el enlace públicamente.",
    },
  },

  en: {
    meta: { title: "RAYOS · 50 · 12.08.2026 (private)" },
    skipLink: "Skip to content",
    langToggle: { label: "Language" },
    opening: {
      kicker: "Private page — not indexed",
      scrollCue: "Scroll",
    },
    interruption: { label: "Alignment" },
    kindLabels: kindLabels_en,
    materials: {
      index: "02",
      title: "The photos",
      cta: "Click here and add whatever photo you fancy. Just make sure it's got something to do with David.",
      addLabel: "Add",
      changeLabel: "Change",
      uploadingLabel: "Uploading…",
      uploadError: "Couldn't upload that photo — please try again.",
      moreLabel: "Add another",
    },
    dayplan: {
      index: "03",
      title: "Schedule",
      labels: {
        vermouth: "Vermouth",
        lunch: "Lunch",
        freestyle: "Freestyle session",
        programmed: "Programmed music",
      },
      eclipseTitle: "Eclipse — times to be confirmed",
      eclipseFields: {
        partialStart: "Partial begins",
        totalStart: "Totality begins",
        maximum: "Maximum",
        totalEnd: "Totality ends",
        partialEnd: "Partial ends",
      },
      tbd: "[TBD]",
    },
    info: {
      index: "04",
      title: "Information",
      venue: "Venue",
      address: "Address",
      map: "Map",
      mapPlaceholder: "[Map — enabled once the address is confirmed]",
      transport: "Getting there",
      accessibility: "Accessibility",
      contact: "Contact",
      deadline: "RSVP deadline",
      tbd: "[TBD]",
    },
    rsvp: {
      index: "05",
      title: "RSVP",
      name: "Name",
      namePlaceholder: "First and last name",
      attendance: "Are you coming?",
      attendanceOptions: { yes: "Yes", no: "No", maybe: "Not sure yet" },
      guests: "Number of guests",
      dietary: "Dietary requirements or allergies",
      dietaryPlaceholder: "List them here, if any",
      contactLabel: "Contact email or phone",
      contactPlaceholder: "For confirmations or changes",
      musicSlot: "I'd like to request a slot in the freestyle session",
      musicDetail: "Format / approximate length",
      musicDetailPlaceholder: "E.g.: 30 min",
      submit: "Submit",
      submitting: "Sending…",
      statusOk: "Response recorded. Thank you!",
      statusError: "Couldn't send that — please try again in a moment.",
      privacyNote: "Only the organizer sees your answers.",
    },
    footer: {
      privacyNote: "Private page. Not indexed. Please don't share this link publicly.",
    },
  },
};
