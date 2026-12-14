import Link from 'next/link';
import { ClipboardList, MapPin, MessageCircle, HeartHandshake } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const steps = [
  { title: 'Tell us what you need', description: 'Share your city, date, guest count and budget. It takes about two minutes.', Icon: ClipboardList },
  { title: 'Look at venues', description: 'Photos, capacity, spaces and starting prices are all on the page.', Icon: MapPin },
  { title: 'Talk to a planner', description: 'The first call is free, on the phone or WhatsApp. We can set up site visits for your shortlist.', Icon: MessageCircle },
  { title: 'Plan with confidence', description: 'Choose a venue with our help, with one point of contact and a coordinator on the wedding day.', Icon: HeartHandshake },
];

export default function HowItWorks() {
  return (
    <section className="hiw-section" aria-labelledby="hiw-title">
      <div className="wrap">
        <header className="hiw-heading">
          <p className="hiw-eyebrow">YOUR DAY, THOUGHTFULLY PLANNED</p>
          <h2 id="hiw-title">How it <em>works</em></h2>
          <p>Four steps, from a rough idea to a shortlist.</p>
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
            <p>Give us your city and date and we’ll start the shortlist.</p>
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
