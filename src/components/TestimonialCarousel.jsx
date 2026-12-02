'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function TestimonialCarousel({ testimonials, rating = null }) {
  const [active, setActive] = useState(0);
  const touchStart = useRef(null);
  const count = testimonials.length;

  if (!count) return null;

  const current = testimonials[active];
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
    <section className="sec testimonial-section" aria-labelledby="testimonial-title">
      <div className="wrap">
        <header className="testimonial-heading center">
          {rating ? <p className="testimonial-rating">Rated {rating} on Google</p> : null}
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
                  alt={`Wedding celebration representing ${current.names}`}
                  fill
                  sizes="(max-width: 700px) 100vw, 40vw"
                  priority={active === 0}
                />
              ) : (
                <div className="testimonial-placeholder" role="img" aria-label={`Wedding photo placeholder for ${current.names}`} />
              )}
            </div>
            <div className="testimonial-copy">
              <span className="testimonial-quote-mark" aria-hidden="true">“</span>
              <blockquote>{current.quote}</blockquote>
              <div className="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p className="testimonial-names">{current.names}</p>
              <p className="testimonial-meta">{current.venue} · {current.city} · {current.month}</p>
            </div>
          </article>

          <div className="testimonial-controls">
            <button className="testimonial-arrow" type="button" onClick={previous} aria-label="Previous testimonial">
              <ArrowLeft size={19} aria-hidden="true" />
            </button>
            <div className="testimonial-dots" aria-label="Choose a testimonial">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.names}
                  type="button"
                  className={index === active ? 'is-active' : ''}
                  aria-label={`Show testimonial from ${testimonial.names}`}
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
