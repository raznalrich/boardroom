/**
 * Event formats shown on the public site while the events programme is being prepared.
 * No dates, venues or listings are shown until events are announced.
 */
export interface EventCategory {
  icon: string;
  name: string;
  blurb: string;
}

export const EVENT_CATEGORIES: EventCategory[] = [
  { icon: '🏛️', name: 'Leadership Summits', blurb: 'Flagship gatherings where senior leaders share strategy, vision and lessons from the top.' },
  { icon: '🤝', name: 'CEO Roundtables', blurb: 'Small, closed-door discussions among chief executives on the issues shaping their industries.' },
  { icon: '🌐', name: 'Business Networking', blurb: 'Curated introductions between executives, founders and investors across the region.' },
  { icon: '🎤', name: 'Industry Conferences', blurb: 'Sector-focused programmes with expert speakers, panels and market insight.' }
];

/** Ways organisations and individuals can get involved before events launch. Each opens the contact form with `subject` filled in. */
export interface EventPartnerRole {
  icon: string;
  title: string;
  blurb: string;
  cta: string;
  subject: string;
}

export const EVENT_PARTNER_ROLES: EventPartnerRole[] = [
  {
    icon: '⭐', title: 'Sponsors',
    blurb: 'Put your brand in front of senior executives and decision-makers. Early sponsors help shape our first events and get priority placement.',
    cta: 'Become a sponsor', subject: 'Sponsorship enquiry'
  },
  {
    icon: '🎙️', title: 'Speakers',
    blurb: 'Share your expertise on our stages. We are looking for leaders, founders and specialists with insight worth hearing.',
    cta: 'Apply to speak', subject: 'Speaker enquiry'
  },
  {
    icon: '🤝', title: 'Corporate Partners',
    blurb: 'Work with us on co-hosted roundtables, industry programmes and long-term partnerships across the region.',
    cta: 'Partner with us', subject: 'Corporate partnership enquiry'
  }
];
