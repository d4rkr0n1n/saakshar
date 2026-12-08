import type { PillarIcon as Name } from "@/lib/content";

const tiles: Record<Name, { fill: string; inner: React.ReactNode }> = {
  access: {
    fill: "#FF9933",
    inner: (
      <>
        <path d="M10 24 L24 12 L38 24 V37 H10Z" fill="#FFFFFF" />
        <rect x="20" y="27" width="8" height="10" fill="#1A1A2E" />
      </>
    ),
  },
  quality: {
    fill: "#000080",
    inner: (
      <>
        <path d="M12 14 H23 V36 H12Z M25 14 H36 V36 H25Z" fill="#FFFFFF" />
        <path d="M15 20 H20 M15 25 H20 M28 20 H33 M28 25 H33" stroke="#000080" strokeWidth="2" />
      </>
    ),
  },
  inclusion: {
    fill: "#138808",
    inner: (
      <>
        <circle cx="17" cy="19" r="5" fill="#FFFFFF" />
        <circle cx="31" cy="19" r="5" fill="#FFFFFF" />
        <path d="M8 36 C8 28 26 28 26 36Z M22 36 C22 28 40 28 40 36Z" fill="#FFFFFF" />
      </>
    ),
  },
  lifelong: {
    fill: "#1A1A2E",
    inner: (
      <>
        <path d="M24 36 C23 28 25 22 24 14" stroke="#1FA30F" strokeWidth="3" fill="none" />
        <path d="M24 24 C17 24 13 19 13 14 C19 14 24 18 24 24Z M24 20 C31 20 35 15 35 10 C29 10 24 14 24 20Z" fill="#1FA30F" />
        <path d="M12 36 H36" stroke="#FF9933" strokeWidth="3" />
      </>
    ),
  },
};

export function PillarIcon({ name }: { name: Name }) {
  const t = tiles[name];
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="mb-4 block size-12">
      <rect width="48" height="48" rx="8" fill={t.fill} />
      {t.inner}
    </svg>
  );
}
