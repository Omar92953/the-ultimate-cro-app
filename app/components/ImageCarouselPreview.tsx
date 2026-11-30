/**
 * Live preview of the image carousel: the same markup and stylesheet as ucs-image-carousel.js,
 * with working arrows and dots. `phone` shows the mobile layout (the storefront switches with a
 * media query, so the preview sets the phone column count itself).
 */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { flowStyle, imageCarouselClass, imageCarouselVars, sized, type ImageCarouselConfig } from "../lib/image-carousel";

const Chevron = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
    <path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function ImageCarouselPreview({ config: c, phone }: { config: ImageCarouselConfig; phone: boolean }) {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const slides = c.slides.filter((s) => s.image?.url);
  const flow = c.layout.effect === "coverflow";
  const per = phone ? c.layout.perMobile + 0.15 : c.layout.perDesktop;
  const pages = flow ? slides.length : Math.max(1, Math.ceil(slides.length - per) + 1);
  const fits = !flow && slides.length <= per;
  const vars = imageCarouselVars(c) as CSSProperties & Record<string, string>;
  if (phone) vars["--ucs-ic-n"] = String(per);

  const step = () => {
    const first = track.current?.querySelector<HTMLElement>(".ucs-ic__slide") ?? undefined;
    return first ? first.offsetWidth + (flow ? 0 : c.layout.gap) : 0;
  };
  // Coverflow: draw each slide by its distance from the centre, like the storefront script.
  const drawFlow = () => {
    const t = track.current;
    if (!t) return;
    const mid = t.scrollLeft + t.clientWidth / 2;
    const w = step() || 1;
    for (const el of Array.from(t.querySelectorAll<HTMLElement>(".ucs-ic__slide"))) {
      // The card moves and shrinks, not the slide (the browser snaps to the slide's box), as on the storefront.
      const { transform, ...st } = flow ? flowStyle((el.offsetLeft + el.offsetWidth / 2 - mid) / w) : { transform: "", zIndex: "", opacity: "" };
      Object.assign(el.style, st);
      if (el.firstElementChild instanceof HTMLElement) el.firstElementChild.style.transform = transform;
    }
  };
  useEffect(drawFlow);
  // Where slide i rests (centred in coverflow, at the start otherwise), like the storefront script: scrolling
  // straight there keeps the browser's snapping from moving the carousel again once it stops.
  const spot = (t: HTMLElement, els: HTMLElement[], i: number) => {
    const max = t.scrollWidth - t.clientWidth;
    const el = els[i];
    return Math.max(0, Math.min(max, Math.round(flow ? el.offsetLeft + el.offsetWidth / 2 - t.clientWidth / 2 : el.offsetLeft)));
  };
  const go = (dir: number) => {
    const t = track.current;
    if (!t) return;
    const els = Array.from(t.querySelectorAll<HTMLElement>(".ucs-ic__slide"));
    if (!els.length) return;
    const max = t.scrollWidth - t.clientWidth;
    let cur = 0;
    els.forEach((_, i) => {
      if (Math.abs(spot(t, els, i) - t.scrollLeft) < Math.abs(spot(t, els, cur) - t.scrollLeft)) cur = i;
    });
    let to: number;
    if (dir > 0 && t.scrollLeft >= max - 4) to = 0;
    else if (dir < 0 && t.scrollLeft < 4) to = max;
    else {
      let k = cur;
      do k += dir;
      while (k > 0 && k < els.length - 1 && spot(t, els, k) === spot(t, els, cur));
      to = spot(t, els, Math.max(0, Math.min(els.length - 1, k)));
    }
    t.scrollTo({ left: to, behavior: "smooth" });
  };

  if (!slides.length) {
    return <p style={{ padding: 24, textAlign: "center", color: "#616161" }}>Add images on the left to see the carousel.</p>;
  }
  return (
    <div className={`${imageCarouselClass(c)}${fits ? " ucs-ic--fits" : ""}`} style={vars}>
      <div className="ucs-wrap">
        {c.heading.show && (c.heading.text || c.heading.sub) ? (
          <div className="ucs-head">
            {c.heading.text ? <h2>{c.heading.text}</h2> : null}
            {c.heading.sub ? <p>{c.heading.sub}</p> : null}
          </div>
        ) : null}
        <div className="ucs-ic__vp">
          <ul className="ucs-ic__track" ref={track} style={{ "--ucs-flow-n": String(slides.length) } as CSSProperties} onScroll={(e) => {
              setAt(Math.round(e.currentTarget.scrollLeft / (step() || 1)));
              drawFlow();
            }}>
            {flow ? <li className="ucs-ic__pad" aria-hidden="true" /> : null}
            {slides.map((s, i) => (
              <li key={i} className="ucs-ic__slide">
                <div className="ucs-ic__card">
                  <span className="ucs-ic__media">
                    <img src={sized(s.image!.url!, 540)} alt={s.alt || s.title} />
                  </span>
                  {s.title || s.text || s.button ? (
                    <span className="ucs-ic__cap">
                      {s.title ? <span className="ucs-ic__title">{s.title}</span> : null}
                      {s.text ? <span className="ucs-ic__text">{s.text}</span> : null}
                      {s.button ? <span className="ucs-ic__btn">{s.button}</span> : null}
                    </span>
                  ) : null}
                </div>
              </li>
            ))}
            {flow ? <li className="ucs-ic__pad" aria-hidden="true" /> : null}
          </ul>
          <button type="button" className="ucs-ic__arrow ucs-ic__arrow--prev" aria-label="Previous" onClick={() => go(-1)}>
            <Chevron />
          </button>
          <button type="button" className="ucs-ic__arrow ucs-ic__arrow--next" aria-label="Next" onClick={() => go(1)}>
            <Chevron />
          </button>
        </div>
        <div className="ucs-ic__dots">
          {pages > 1
            ? Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className="ucs-ic__dot"
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === at}
                  onClick={() => track.current?.scrollTo({ left: i * step(), behavior: "smooth" })}
                />
              ))
            : null}
        </div>
      </div>
    </div>
  );
}
