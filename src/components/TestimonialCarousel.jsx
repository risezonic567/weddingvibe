'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { testimonials as testimonialData } from '@/data/content';

export default function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  const touchStart = useRef(null);
  const count = testimonialData.length;

  if (!count) return null;

  const current = testimonialData[active];
  const testimonialMeta = [current.venue, current.city, current.month].filter(Boolean).join(' · ');
  const show = (index) => setActive((index + count) % count);
  const previous = () => show(active - 1);
  const next = () => show(active + 1);

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      previous();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      next();
    }
  }

  function handleTouchEnd(event) {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 45) (distance > 0 ? previous : next)();
    touchStart.current = null;
  }

  return (
    <section className="sec testimonial-section" aria-labelle dby="testimonial-title">
      <div className="wrap">
        <header className="testimonial-heading center">
          <p className="eyebrow">TESTIMONIALS</p>
          <h2 id="testimonial-title" className="h2">Loved by <em>couples</em></h2>
          <span className="testimonial-divider" aria-hidden="true" />
          <p className="sub">What families say after their celebration.</p>
        </header>

        <div
          className="testimonial-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Couple testimonials"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
          onTouchEnd={handleTouchEnd}
        >
          <article className="testimonial-feature" aria-live="polite" aria-atomic="true">
            <div className="testimonial-photo">
              {current.image ? (
                <Image
                  src={current.image}
                  alt={`Wedding celebration representing ${current.name}`}
                  fill
                  sizes="(max-width: 700px) 100vw, 40vw"
                  priority={active === 0}
                />
              ) : (
                <div className="testimonial-placeholder" role="img" aria-label={`Wedding photo placeholder for ${current.name}`} />
              )}
            </div>
            <div className="testimonial-copy">
              <span className="testimonial-quote-mark" aria-hidden="true">“</span>
              <blockquote>{current.quote}</blockquote>
              <p className="testimonial-names">{current.name}</p>
              {testimonialMeta && <p className="testimonial-meta">{testimonialMeta}</p>}
            </div>
          </article>

          <div className="testimonial-controls">
            <button className="testimonial-arrow" type="button" onClick={previous} aria-label="Previous testimonial">
              <ArrowLeft size={19} aria-hidden="true" />
            </button>
            <div className="testimonial-dots" aria-label="Choose a testimonial">
              {testimonialData.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  type="button"
                  className={index === active ? 'is-active' : ''}
                  aria-label={`Show testimonial from ${testimonial.name}`}
                  aria-current={index === active ? 'true' : undefined}
                  onClick={() => show(index)}
                />
              ))}
            </div>
            <button className="testimonial-arrow" type="button" onClick={next} aria-label="Next testimonial">
              <ArrowRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
