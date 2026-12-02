import Link from 'next/link';
import { ClipboardList, MapPin, MessageCircle, HeartHandshake } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const steps = [
  { title: 'Tell us what you need', description: 'Share your city, date, guest count and budget.', Icon: ClipboardList },
  { title: 'Explore venues', description: 'Review photos, spaces, capacity and starting prices.', Icon: MapPin },
  { title: 'Talk to a planner', description: 'Get a free consultation and arrange site visits.', Icon: MessageCircle },
  { title: 'Plan with confidence', description: 'Choose a venue with your planning team by your side.', Icon: HeartHandshake },
];

export default function HowItWorks() {
  return (
    <section className="hiw-section" aria-labelledby="hiw-title">
      <div className="wrap">
        <header className="hiw-heading">
          <p className="hiw-eyebrow">YOUR DAY, THOUGHTFULLY PLANNED</p>
          <h2 id="hiw-title">How it <em>works</em></h2>
          <p>From first idea to a venue shortlist in four simple steps.</p>
        </header>

        <ScrollReveal className="hiw-reveal">
          <div className="hiw-timeline">
            <ol className="hiw-steps">
              {steps.map(({ title, description, Icon }, index) => (
                <li className="hiw-step reveal-item" key={title}>
                  <span className="hiw-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.7} /></span>
                  <span className="hiw-number" aria-label={`Step ${index + 1}`}>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </ScrollReveal>

        <div className="hiw-cta">
          <div>
            <strong>Ready to find your venue?</strong>
            <p>Start with your city and date. We will do the shortlisting.</p>
          </div>
          <div className="hiw-actions">
            <Link className="hiw-primary" href="#venue-quiz">Start my wedding planning</Link>
            <a className="hiw-secondary" href="https://wa.me/919266730494">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
