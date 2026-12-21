"use client";
import { useState, useRef } from "react";
import { Search } from "lucide-react";
import { normalize, searchIndex } from "../records";
import Link from "next/link";

export default function PortalSearch() {
  const [query, setQuery] = useState(""),
    [open, setOpen] = useState(false),
    input = useRef(null);
  const key = normalize(query);
  const hits = key
    ? searchIndex.filter(([label]) => normalize(label).includes(key))
    : [];
  return (
    <form
      role="search"
      className="hub-search"
      onSubmit={(e) => {
        e.preventDefault();
        if (hits.length) e.currentTarget.querySelector("a")?.click();
        else {
          input.current.focus();
          setOpen(true);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          input.current.focus();
          setOpen(false);
        }
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          const controls = [
            input.current,
            ...e.currentTarget.querySelectorAll("a"),
          ];
          const next =
            controls.indexOf(e.target) + (e.key === "ArrowDown" ? 1 : -1);
          if (controls[next]) {
            e.preventDefault();
            controls[next].focus();
          }
        }
      }}
    >
      <input
        aria-label="Tìm dịch vụ, đơn vị, thông báo"
        ref={input}
        type="search"
        placeholder="Tìm dịch vụ, đơn vị, thông báo..."
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
      />
      <button type="submit" aria-label="Tìm kiếm">
        <Search size={26} />
      </button>
      {open && key && (
        <div data-lenis-prevent className="hub-hits">
          {hits.length ? (
            hits.map(([name, url]) => (
              <Link key={name + url} href={url} onClick={() => setOpen(false)}>
                {name}
              </Link>
            ))
          ) : (
            <p>Không tìm thấy kết quả phù hợp.</p>
          )}
        </div>
      )}
    </form>
  );
}
