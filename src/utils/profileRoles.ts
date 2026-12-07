/**
 * Role tags shown on member profiles.
 *
 * There is no dedicated "role tag" column. Today the information is spread over
 * three fields, so the tag is derived rather than stored:
 *   - custom_title   : free-text badge set by an admin (e.g. "President", "Design Head")
 *   - is_core_member : boolean flag
 *   - role           : 'member' | 'admin' (access level, not a club title)
 *
 * Priority: President > Head > Core > Member. Anything else an admin typed into
 * custom_title is kept as a secondary label (see `extraTitle`).
 */
export type RoleTagKey = 'president' | 'head' | 'core' | 'member';

export interface RoleTag {
  key: RoleTagKey;
  label: string;
  /** Free-text custom title when it says more than the tag does. */
  extraTitle: string | null;
}

interface RoleSource {
  custom_title?: string | null;
  is_core_member?: boolean | null;
}

export const ROLE_TAG_STYLES: Record<RoleTagKey, string> = {
  president: 'text-amber-200 bg-amber-500/15 border-amber-400/40 shadow-[0_0_18px_rgba(251,191,36,0.25)]',
  head: 'text-fuchsia-200 bg-fuchsia-500/15 border-fuchsia-400/40 shadow-[0_0_18px_rgba(217,70,239,0.2)]',
  core: 'text-cyan-200 bg-cyan-500/15 border-cyan-400/40 shadow-[0_0_18px_rgba(0,255,213,0.18)]',
  member: 'text-zinc-300 bg-white/5 border-white/15',
};

export function getRoleTag(source: RoleSource): RoleTag {
  const title = (source.custom_title ?? '').trim();
  const lower = title.toLowerCase();

  let key: RoleTagKey = 'member';
  if (/\bpresident\b/.test(lower)) key = 'president';
  else if (/\bhead\b/.test(lower)) key = 'head';
  else if (source.is_core_member || /\bcore\b/.test(lower)) key = 'core';

  const label = { president: 'President', head: 'Head', core: 'Core', member: 'Member' }[key];
  const extraTitle = title && title.toLowerCase() !== label.toLowerCase() ? title : null;

  return { key, label, extraTitle };
}
