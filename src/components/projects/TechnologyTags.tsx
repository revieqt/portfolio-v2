import type { TechnologyTagsProps } from "@/src/types/project";

export default function TechnologyTags({
  technologies,
  limit = 5,
  variant = "card",
}: TechnologyTagsProps) {
  const isDetail = variant === "detail";

  return (
    <div className={isDetail ? "mt-3 flex flex-wrap gap-2" : "flex flex-wrap gap-1.5"}>
      {technologies.slice(0, limit).map((technology) => (
        <span
          key={technology}
          className={
            isDetail
              ? "rounded-full border border-border bg-muted px-3 py-1.5 text-sm text-muted-foreground"
              : "rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
          }
        >
          {technology}
        </span>
      ))}

      {technologies.length > limit && (
        <span
          className={
            isDetail
              ? "rounded-full border border-border bg-muted px-3 py-1.5 text-sm text-muted-foreground"
              : "rounded-full border border-border bg-muted px-2.5 py-1 text-xs text-muted-foreground"
          }
        >
          +{technologies.length - limit}
        </span>
      )}
    </div>
  );
}
