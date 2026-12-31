/** Keeps Azerbaijani endings on the line of their word: "2-ci", "Hackathon-un". Works on every "az" text inside a data file */
export function glue<T>(data: T): T {
  if (Array.isArray(data)) return data.map(glue) as T;
  if (!data || typeof data !== 'object') return data;
  return Object.fromEntries(
    Object.entries(data).map(([key, v]) => [key, key === 'az' && typeof v === 'string' && !/^(https?:|\/)/.test(v) ? v.replace(/(?<=[\p{L}\d]-)(?=\p{Ll}{1,6}(?!\p{L}))/gu, '\u2060') : glue(v)]),
  ) as T;
}
