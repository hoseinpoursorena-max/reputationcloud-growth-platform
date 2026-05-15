import type { SimpleIcon } from "simple-icons";

type BrandLogoBadgeProps = {
  name: string;
  iconSlug?: string;
  iconData?: SimpleIcon;
  category: string;
  description?: string;
};

function initials(name: string) {
  return name
    .replace("/", " ")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function BrandLogoBadge({ name, iconData, category, description }: BrandLogoBadgeProps) {
  const iconColor = iconData ? `#${iconData.hex}` : undefined;

  return (
    <div className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-trust-500/30 hover:shadow-premium">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-navy-950 transition group-hover:border-trust-500/30 group-hover:bg-trust-500/8">
          {iconData ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" style={{ color: iconColor }}>
              <path d={iconData.path} fill="currentColor" />
            </svg>
          ) : (
            <span className="text-xs font-semibold tracking-wide text-navy-950">{initials(name)}</span>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-navy-950">{name}</h3>
          <p className="mt-1 text-xs font-medium text-trust-700">{category}</p>
          {description ? <p className="mt-2 text-xs leading-5 text-slate-500">{description}</p> : null}
        </div>
      </div>
    </div>
  );
}
