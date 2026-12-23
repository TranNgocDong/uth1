import { links, services, orgs, menus, portal } from "./content";
import photos from "./news-images.json";
import { guides } from "./guides";
import programs from "./ui/programs.json";
import unitInfo from "./unit-info.json";
import archive from "./archive.json";
export const normalize = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("đ", "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
export function matches(query, ...items) {
  const haystack = normalize(items.join(" "));
  return normalize(query)
    .split(" ")
    .every((word) => haystack.includes(word));
}
export const pages = [
  ["Tổng quan Hub", "/hub"],
  ["Tuyển sinh & Đào tạo", "/tuyen-sinh"],
  ["Danh bạ 31 đơn vị", "/don-vi"],
  ["Tin tức – Sự kiện", "/tin-tuc"],
  ["Tra cứu & Dịch vụ", "/dich-vu"],
  ["Cổng sinh viên", portal],
];
const tags = ["Thể thao", "Học thuật", "Hàng hải", "Nghiên cứu"];
const summaries = [
  "Thành tích của đoàn sinh viên UTH tại đấu trường thể thao khu vực.",
  "Nhìn lại hành trình tranh tài của các đội tuyển lập trình UTH.",
  "Góc nhìn của chuyên gia quốc tế về phát triển hàng hải bền vững.",
  "Những kết quả nổi bật của sinh viên tại giải thưởng nghiên cứu khoa học.",
];
function dateKey(date = "") {
  return date.split("/").reverse().join("");
}
export const news = [...links.slice(60, 65), ...archive.news]
  .map(([title, url]) => {
    const { src, date = "", alt, cover } = photos[url] || {};
    const tag = [60, 61, 62, 64].findIndex((k) => links[k][1] === url);
    return [
      title,
      url,
      src,
      date + (tag < 0 ? "" : " · " + tags[tag].toUpperCase()),
      summaries[tag],
      alt,
      cover,
    ];
  })
  .sort((a, b) =>
    dateKey(photos[b[1]]?.date).localeCompare(dateKey(photos[a[1]]?.date)),
  );
export const notices = [
  ...links
    .slice(66, 73)
    .map((item, i) => [
      ...item,
      ["18/12", "11/12", "06/12", "27/11", "23/11", "21/11"][i],
    ]),
  ...archive.notices,
];
export const units = links.slice(26, 57).map(([title, url], i) => ({
  ...unitInfo[i + 26],
  id: "don-vi-" + (i + 26),
  title: title.replace(/\s*\(xem cơ cấu tổ chức\)$/i, ""),
  url,
  category: /^(Viện|Khoa)/.test(title)
    ? 0
    : /^(Phòng|Văn phòng)/.test(title)
      ? 1
      : 2,
}));
export const directoryLabels = [
  "Viện & Khoa",
  "Phòng & Ban",
  "Trung tâm & Tổ chức",
];
const extras = [
  [
    ["Tổng quan & Triết lý", "/#topic-01"],
    ["Lịch sử hình thành", "/#topic-03"],
    ["Danh bạ 31 đơn vị", "/don-vi"],
    ["Hệ thống 6 cơ sở", "/hub#hub-footer"],
  ],
  [pages[1], links[10]],
  [pages[1]],
  [],
  [],
  [pages[2]],
  [pages[2]],
  [
    pages[0],
    pages[3],
    pages[4],
    ["Hướng dẫn sinh viên", "/dich-vu#huong-dan"],
    ["Tất cả tiện ích", "/hub#hub-services"],
    ...services.map(([label, href]) => [label, href]),
  ],
];
export const menuItems = menus.map(([label, start, end], i) => ({
  label,
  href: end ? null : links[start][1],
  items: end ? [...extras[i], ...links.slice(start, end)] : [],
}));
export const searchIndex = [
  ...pages,
  [
    "Mã trường UTH và thông tin xét tuyển 2026",
    "/tuyen-sinh",
    "mã tuyển sinh điểm chuẩn mã ngành",
  ],
  ["Giới thiệu và triết lý giáo dục UTH", "/#topic-01", "tên trường"],
  ["Lịch sử hình thành UTH", "/#topic-03", "năm thành lập"],
  [
    "Địa chỉ các cơ sở UTH",
    "/hub#hub-footer",
    "đường Võ Oanh Tô Ký Đào Trí Đồng Nai liên hệ",
  ],
  ...guides.map(({ title, id, keywords, label }) => [
    title,
    "/dich-vu#" + id,
    label + " " + keywords,
  ]),
  ...services.map(([label, url]) => [label, url]),
  ...programs.map(([, code, name, , note, , url]) => [
    name + " · " + code,
    url,
    note,
  ]),
  ...units.map(({ title, id, description, phone, email }) => [
    title,
    "/don-vi#" + id,
    [description, phone, email].join(" "),
  ]),
  ...news.map(([label, url]) => [label, url]),
  ...notices.map(([label, url]) => [label, url]),
  ...orgs.map(([n, t, url]) => [n + " · " + t, url]),
  ...links.slice(0, 26),
  ...links.slice(57),
].filter(
  ([label, url], i, a) =>
    !label.startsWith("Xem thêm") &&
    a.findIndex(([n, u]) => u === url && label === n) === i,
);
