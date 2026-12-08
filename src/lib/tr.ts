// Türkçe yer adı ekleri: İstanbul'a / İstanbul'da / İstanbul'dan, Ankara'ya, Kocaeli'ne
const BACK = 'aıou', VOW = 'aeıioöuü', HARD = 'fstkçşhp';
const EXC: Record<string, [string, string, string]> = {
  Kocaeli: ["Kocaeli'ne", "Kocaeli'nde", "Kocaeli'nden"],
};
export const ek = (name: string) => {
  if (EXC[name]) return EXC[name];
  const low = name.toLocaleLowerCase('tr');
  const lastV = [...low].reverse().find((c) => VOW.includes(c)) || 'a';
  const a = BACK.includes(lastV) ? 'a' : 'e';
  const end = low.slice(-1);
  const vowelEnd = VOW.includes(end);
  const d = HARD.includes(end) ? 't' : 'd';
  return [`${name}'${vowelEnd ? 'y' : ''}${a}`, `${name}'${d}${a}`, `${name}'${d}${a}n`] as [string, string, string];
};
export const ya = (n: string) => ek(n)[0];
export const da = (n: string) => ek(n)[1];
export const dan = (n: string) => ek(n)[2];
export const slugTr = (s: string) => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
