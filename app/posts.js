import { news, notices, articlePath } from "./records";
import reports from "./articles.json";
export const datedNotices = notices.map(([label, url]) => [
  label,
  url,
  reports[url]?.date || "",
]);
export const posts = [...news, ...notices].map(
  ([title, url, photo, , , alt]) => ({
    ...reports[url],
    title,
    url,
    photo,
    alt,
    slug: articlePath(url).split("/").pop(),
    isNotice: notices.some(([, href]) => url === href),
  }),
);
