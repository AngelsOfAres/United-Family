export type FamilyMember = {
  id: string;
  name: string;
  month: number; // 1 = January
  day: number;
  role: string; // e.g. "Mom", "Cousin", "Grandpa"
  color: string; // tailwind gradient classes for the avatar
  photo?: string; // Optional portrait URL; initials are used when omitted.
  quote?: string;
};

/**
 * EDIT THIS LIST to add or change your family's birthdays.
 * month: 1-12, day: 1-31. That's all there is to it.
 */
export const FAMILY: FamilyMember[] = [
  { id: 'fathi',   name: 'Fathi Majdalawieh',   month: 1,  day: 14, role: '1st Generation',      color: 'from-rose-400 to-pink-600', quote: 'Knits the best scarves.' },
  { id: 'mona',    name: 'Mona Kurtum',            month: 5,  day: 3,  role: '1st Generation',          color: 'from-sky-400 to-blue-600', quote: 'Weekend grill master.' },
  { id: 'amin',   name: 'Amin Majdalawieh',           month: 3,  day: 22, role: '2nd Generation',          color: 'from-amber-300 to-orange-500', quote: 'Keeps everyone on time.' },
  { id: 'osama',    name: 'Osama Majdalawieh',            month: 4,  day: 9,  role: '2nd Generation',          color: 'from-indigo-400 to-violet-600', quote: 'Space fact collector.' },
  { id: 'rana',   name: 'Rana Majdalawieh',           month: 8,  day: 30, role: '2nd Generation',     color: 'from-teal-300 to-emerald-600', quote: 'Draws on everything.' },
  { id: 'ahmed',    name: 'Ahmed Majdalawieh',       month: 10,  day: 5,  role: '2nd Generation',         color: 'from-fuchsia-400 to-rose-600', quote: 'Reads a book a week.' },
  { id: 'reem',   name: 'Reem Majdalawieh',     month: 12,  day: 28, role: '2nd Generation',        color: 'from-cyan-400 to-sky-600', quote: 'Never lets a fish go.' },
  { id: 'shuaib',   name: 'Shuaib Qaderi',    month: 2,  day: 20, role: '2nd Gen Spouse',       color: 'from-cyan-400 to-sky-600', quote: 'Left foot of gold.' },
  { id: 'anas',   name: 'Anas Tarakji',    month: 5,  day: 16, role: '3rd Generation',       color: 'from-cyan-400 to-sky-600', quote: 'Left foot of gold.' },
  { id: 'omar',   name: 'Omar Tarakji',    month: 2,  day: 16, role: '3rd Generation',       color: 'from-cyan-400 to-sky-600', quote: 'Left foot of gold.' },
  { id: 'yazan',   name: 'Yazan Tarakji',    month: 6,  day: 22, role: '3rd Generation',       color: 'from-cyan-400 to-sky-600', quote: 'Left foot of gold.' },
];

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const MONTH_SHORT = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
];

export function daysUntil(month: number, day: number, today = new Date()): number {
  const now = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  let next = new Date(now.getFullYear(), month - 1, day);
  if (next < now) {
    next = new Date(now.getFullYear() + 1, month - 1, day);
  }
  return Math.round((next.getTime() - now.getTime()) / 86_400_000);
}

export function turningAge(member: FamilyMember, birthYear: number, today = new Date()): number {
  let age = today.getFullYear() - birthYear;
  const next = new Date(today.getFullYear(), member.month - 1, member.day);
  const now = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (next < now) age += 1;
  return age;
}

export function sortByUpcoming(members: FamilyMember[], today = new Date()): FamilyMember[] {
  return [...members].sort((a, b) => {
    const da = daysUntil(a.month, a.day, today);
    const db = daysUntil(b.month, b.day, today);
    if (da !== db) return da - db;
    return a.month - b.month || a.day - b.day;
  });
}
