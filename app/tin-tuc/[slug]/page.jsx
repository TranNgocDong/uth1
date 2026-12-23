import Reading from "../../ui/Reading";
import { posts } from "../../posts";
import { articlePath } from "../../records";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}
const getPost = (slug) => posts.find((p) => p.slug === slug);
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: getPost(slug)?.title + " | UTH Hub" };
}
export default async function Page({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const {
    title,
    category,
    date,
    photo,
    alt,
    lead,
    paragraphs,
    url,
    source,
    isNotice,
  } = post;
  const group = posts
    .filter((p) => p !== post && p.isNotice === isNotice)
    .sort(
      (a, b) =>
        Number(b.category === category) - Number(a.category === category),
    )
    .slice(0, 3);
  return (
    <Reading
      index={3}
      section={isNotice ? "Thông báo" : "Tin tức"}
      title={title}
      eyebrow={[category, date].filter(Boolean).join(" · ")}
      lead={lead}
      photo={photo}
      alt={alt}
      sources={[
        [
          url.endsWith(".pdf")
            ? "Văn bản gốc của UTH (PDF)"
            : "Bản gốc trên website UTH",
          url,
        ],
        ["Tài liệu bổ sung của UTH", source],
      ]}
      related={[
        ...group.map((p) => [p.title, articlePath(p.url)]),
        ["Tất cả thông báo", "/tin-tuc#thong-bao"],
      ]}
    >
      {paragraphs.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </Reading>
  );
}
