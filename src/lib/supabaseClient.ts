/**
 * A single shared Supabase client for the whole app.
 *
 * The URL and publishable ("anon") key below are meant to be public —
 * they identify the project, not a secret. Everything they can do is
 * governed entirely by the Row Level Security policies on the
 * `photos` and `rsvps` tables and the `rayos-photos` storage bucket
 * (see the migrations applied to project kvzinzypapgabnoiuaxq):
 * anyone can insert a photo or an RSVP, anyone can read photos, and
 * nobody but the project owner (via the Supabase dashboard) can read
 * RSVP submissions.
 */
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://kvzinzypapgabnoiuaxq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Scu-Sd270Gqy1T3ips7MvQ_h7IJFN3Q";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

export const PHOTOS_BUCKET = "rayos-photos";
