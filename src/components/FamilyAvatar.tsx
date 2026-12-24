import { useState } from 'react';
import type { FamilyMember } from '@/data/family';

type Props = {
  member: FamilyMember;
  className: string;
};

export default function FamilyAvatar({ member, className }: Props) {
  const [failedPhoto, setFailedPhoto] = useState<string | null>(null);
  const initials = member.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <span
      className={`relative isolate flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-gradient-to-br ${member.color} shadow-[0_0_22px_rgba(255,255,255,0.16)] ${className}`}
      aria-hidden="true"
    >
      {member.photo && failedPhoto !== member.photo ? (
        <img
          src={member.photo}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setFailedPhoto(member.photo ?? null)}
        />
      ) : (
        <span className="font-display font-semibold tracking-wider text-white drop-shadow-md">
          {initials}
        </span>
      )}
    </span>
  );
}
