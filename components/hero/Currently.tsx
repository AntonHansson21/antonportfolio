import { currently } from "@/data/currently";

export default function Currently() {
  return (
    <div className="flex items-center gap-2">
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: "var(--color-accent)" }}
      />
      <span
        className="text-xs"
        style={{ color: "var(--color-muted)", fontFamily: "var(--font-body)" }}
      >
        {currently.text}
      </span>
    </div>
  );
}
