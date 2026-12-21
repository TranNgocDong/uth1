import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// One sticky stage follows real scroll position, including touch, keyboard
// and scrollbar input. There is no wheel handler or scroll snapping.
export function createStory(root) {
  const stage = root.querySelector(".story-stage");
  const sections = [...stage.querySelectorAll("section,article")];
  const travel = sections.length - 1 + 0.25;
  const progressBar = stage.querySelector(".story-progress");
  root.style.setProperty("--travel", travel * 82 + "svh");
  root.dataset.story = "";

  const frames = sections.map((section) => {
    const photo = section.querySelector(".story-photo");
    const copy = section.querySelector(".story-copy");
    const image = photo.querySelector("img");
    const link = stage.querySelector(
      'header nav a[href="#' + section.id + '"]',
    );
    const title = copy.querySelector("h1,h2");
    section.inert = true;
    gsap.set([copy, photo], { autoAlpha: 0 });
    return { section, photo, copy, title, image, link, tween: null };
  });
  let current = -1;

  // Finish the dissolve even if scrolling stops at a boundary. Never leave
  // two sets of faces or text superimposed while the visitor is reading.
  function show(index, instant) {
    if (current === index) return;
    const direction = index > current ? 1 : -1;
    const prev = frames[current];
    const next = frames[index];
    if (prev) {
      prev.section.inert = true;
      prev.link?.removeAttribute("aria-current");
      prev.tween?.kill();
      prev.tween = gsap
        .timeline()
        .to(
          prev.copy,
          {
            autoAlpha: 0,
            y: direction * -18,
            duration: instant ? 0 : 0.16,
            ease: "power1.in",
          },
          0,
        )
        .to(
          prev.photo,
          { autoAlpha: 0, duration: instant ? 0 : 0.64, ease: "power2.inOut" },
          0,
        );
    }
    current = index;
    next.section.inert = false;
    next.link?.setAttribute("aria-current", "step");
    next.tween?.kill();
    if (instant) {
      gsap.set([next.copy, next.photo], { autoAlpha: 1 });
      gsap.set([next.copy, next.title], { y: 0 });
      return;
    }
    next.tween = gsap
      .timeline()
      .to(next.photo, { autoAlpha: 1, duration: 0.64, ease: "power2.inOut" }, 0)
      .fromTo(
        next.copy,
        { autoAlpha: 0, y: direction * 26 },
        { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" },
        0.16,
      )
      .fromTo(
        next.title,
        { y: direction * 12 },
        { y: 0, duration: 0.5, ease: "power3.out" },
        0.16,
      );
    const mark = next.photo.querySelector(".story-mark");
    if (mark)
      next.tween.fromTo(
        mark.querySelectorAll("path"),
        { strokeDasharray: 1, strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.08,
          stagger: 0.14,
          ease: "power2.inOut",
        },
        0.1,
      );
  }

  function render(progress, instant = false) {
    const time = progress * travel;
    // A small dead zone keeps trackpad inertia from toggling the same title.
    const index = Math.min(Math.round(time), frames.length - 1);
    if (current < 0 || instant || Math.abs(time - current) > 0.53)
      show(index, instant);
    for (
      let i = Math.max(0, current - 1);
      i <= Math.min(current + 1, frames.length - 1);
      i++
    ) {
      const frame = frames[i];
      const t = gsap.utils.clamp(0, 1, (time - i + 1) / 2);
      const zoom = i % 2 ? t : 1 - t;
      const amount = frame.section.id === "topic-04" ? 0.03 : 0.115;
      frame.image.style.transform = "scale(" + (1 + amount * zoom) + ")";
    }
    progressBar.style.transform = "scaleX(" + progress + ")";
  }
  const distance = () => root.offsetHeight - stage.offsetHeight;
  const trigger = ScrollTrigger.create({
    trigger: root,
    start: "top top",
    end: () => "+=" + distance(),
    onUpdate: (self) => render(self.progress),
    onRefresh: (self) => render(self.progress, true),
  });
  render(trigger.progress, true);
  return {
    position(el) {
      const index = sections.indexOf(el);
      if (index < 0) return;
      return (
        root.getBoundingClientRect().top +
        scrollY +
        (distance() * index) / travel
      );
    },
    destroy() {
      trigger.kill();
      delete root.dataset.story;
      root.style.removeProperty("--travel");
      progressBar.style.removeProperty("transform");
      for (const {
        section,
        copy,
        photo,
        image,
        link,
        title,
        tween,
      } of frames) {
        section.inert = false;
        link?.removeAttribute("aria-current");
        tween?.kill();
        gsap.set([copy, title, photo, image], {
          clearProps: "opacity,visibility,transform",
        });
      }
    },
  };
}
