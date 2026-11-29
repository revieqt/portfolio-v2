import type {
  BlogContentProps,
  RenderTextProps,
} from "@/src/types/blog";
import { getYouTubeEmbedUrl } from "@/src/utils/video";

function RenderText({ value }: RenderTextProps) {
  if (typeof value === "string") {
    return <>{value}</>;
  }

  return (
    <>
      {value.map((mark, index) => {
        switch (mark.type) {
          case "bold":
            return <strong key={index}>{mark.text}</strong>;

          case "italic":
            return <em key={index}>{mark.text}</em>;

          case "code":
            return (
              <code
                key={index}
                className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm"
              >
                {mark.text}
              </code>
            );

          default:
            return null;
        }
      })}
    </>
  );
}

export default function BlogContent({ content }: BlogContentProps) {
  return (
    <article className="space-y-7">
      {content.map((block, index) => {
        switch (block.type) {
          case "h1":
            return (
              <h1 key={index} className="text-3xl font-bold">
                <RenderText value={block.text} />
              </h1>
            );

          case "h2":
            return (
              <h2 key={index} className="pt-5 text-2xl font-bold">
                <RenderText value={block.text} />
              </h2>
            );

          case "h3":
            return (
              <h3 key={index} className="pt-3 text-xl font-semibold">
                <RenderText value={block.text} />
              </h3>
            );

          case "text":
            return (
              <p
                key={index}
                className="text-base leading-8 text-muted-foreground"
              >
                <RenderText value={block.text} />
              </p>
            );

          case "link":
            return (
              <p key={index}>
                <a
                  href={block.url}
                  target={block.external ? "_blank" : undefined}
                  rel={block.external ? "noopener noreferrer" : undefined}
                  className="font-medium text-primary underline underline-offset-4"
                >
                  {block.text}
                </a>
              </p>
            );

          case "list": {
            const List = block.style === "ordered" ? "ol" : "ul";

            return (
              <List
                key={index}
                className={`space-y-2 pl-6 text-muted-foreground ${
                  block.style === "ordered" ? "list-decimal" : "list-disc"
                }`}
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <RenderText value={item} />
                  </li>
                ))}
              </List>
            );
          }

          case "image":
            return (
              <figure key={index} className="space-y-3">
                <img
                  src={block.url}
                  alt={block.alt}
                  className="w-full rounded-xl object-cover"
                />

                {block.caption && (
                  <figcaption className="text-center text-sm text-muted-foreground">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case "note": {
            const variants = {
              info: "border-blue-500 bg-blue-500/5",
              success: "border-green-500 bg-green-500/5",
              warning: "border-yellow-500 bg-yellow-500/5",
              danger: "border-red-500 bg-red-500/5",
            };

            return (
              <div
                key={index}
                className={`rounded-xl border-l-4 p-5 ${
                  variants[block.variant ?? "info"]
                }`}
              >
                {block.title && (
                  <h4 className="mb-2 font-semibold">{block.title}</h4>
                )}

                <p className="text-sm leading-7 text-muted-foreground">
                  <RenderText value={block.text} />
                </p>
              </div>
            );
          }

          case "code":
            return (
              <div
                key={index}
                className="overflow-hidden rounded-xl border bg-[#111827] text-white"
              >
                {block.title && (
                  <div className="border-b border-white/10 px-4 py-3 text-xs text-gray-300">
                    {block.title}
                  </div>
                )}

                <pre className="overflow-x-auto p-5 text-sm leading-7">
                  <code>{block.code}</code>
                </pre>

                {block.language && (
                  <div className="border-t border-white/10 px-4 py-2 text-xs text-gray-400">
                    {block.language}
                  </div>
                )}
              </div>
            );

          case "quote":
            return (
              <blockquote
                key={index}
                className="border-l-4 border-primary py-2 pl-6"
              >
                <p className="text-lg italic leading-8">
                  <RenderText value={block.text} />
                </p>

                {(block.author || block.source) && (
                  <footer className="mt-3 text-sm text-muted-foreground">
                    {block.author}
                    {block.source && ` — ${block.source}`}
                  </footer>
                )}
              </blockquote>
            );

          case "divider":
            return <hr key={index} className="border-border" />;

          case "video": {
            const embedUrl = getYouTubeEmbedUrl(block.url);

            return (
              <figure key={index} className="space-y-3">
                {embedUrl ? (
                  <div className="aspect-video overflow-hidden rounded-xl">
                    <iframe
                      src={embedUrl}
                      title={block.title ?? "Embedded video"}
                      className="h-full w-full"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <a
                    href={block.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline"
                  >
                    Watch video
                  </a>
                )}

                {block.title && (
                  <figcaption className="text-center text-sm text-muted-foreground">
                    {block.title}
                  </figcaption>
                )}
              </figure>
            );
          }

          case "table":
            return (
              <div key={index} className="overflow-x-auto rounded-xl border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-muted">
                    <tr>
                      {block.headers.map((header, headerIndex) => (
                        <th key={headerIndex} className="px-4 py-3 font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="border-t">
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex} className="px-4 py-3">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          default:
            return null;
        }
      })}
    </article>
  );
}