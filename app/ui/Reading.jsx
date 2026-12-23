import Detail from "./Detail";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
export default function Reading({
  index,
  section,
  eyebrow,
  title,
  lead,
  action,
  photo,
  alt,
  children,
  sources = [],
  related = [],
}) {
  return (
    <Detail index={index} section={section}>
      <section className="reading">
        <article>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="font-headline">{title}</h1>
          {lead && <p className="standfirst">{lead}</p>}
          {action && (
            <a
              className="primary article-action"
              href={action[1]}
              target="_blank"
              rel="noopener noreferrer"
            >
              {action[0]} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
          {photo && (
            <figure>
              <img src={photo} alt={alt || ""} loading="eager" />
              {alt && <figcaption>{alt}</figcaption>}
            </figure>
          )}
          {children}
          <div className="reading-sources">
            <h2>Nguồn và tài liệu</h2>
            {sources
              .filter(
                ([, url], i, a) =>
                  url && a.findIndex((x) => x[1] === url) === i,
              )
              .map(([label, url]) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              ))}
          </div>
        </article>
        <aside>
          <h2>Xem thêm</h2>
          {related.map(([label, url]) => (
            <Link key={url} href={url}>
              {label}
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          ))}
        </aside>
      </section>
    </Detail>
  );
}
