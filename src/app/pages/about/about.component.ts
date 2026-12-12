import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/data/site.config';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
  host: { class: 'pg' }
})
export class AboutComponent {
  readonly site = SITE;

  founders = [
    { name: 'Abin Krishna Nambiar', role: 'Founder & Chairman', img: 'assets/images/abin.jpg',
      bio: 'Driven by curiosity and a belief that every remarkable journey deserves a voice, Abin Krishna Nambiar founded Beyond the Boardroom to uncover the vision, ambition and human stories behind business success. His mission is to connect ideas, inspire minds and amplify leadership beyond borders.' },
    { name: 'Dr. Snehal Chandorkar', role: 'Chief Executive Officer', img: 'assets/images/snehal.jpg',
      bio: 'Where vision meets influence, Dr. Snehal Chandorkar brings strategic intelligence, media expertise and a global perspective to Beyond the Boardroom. Her leadership is driven by a defining ambition to shape conversations that matter, amplify transformative ideas and establish a media platform that transcends borders and conventional narratives.' },
    { name: 'Sreejesh', role: 'Creative Director', img: 'assets/images/sree.jpg',
      bio: 'A passionate creative professional specializing in digital marketing, brand strategy, and creative innovation. Focused on transforming ideas into impactful brand experiences through strategic thinking, compelling storytelling, and result-driven digital campaigns. Dedicated to delivering creative solutions that inspire audiences and drive business growth.' }
  ];

  pillars = [
    { icon: '💡', title: 'Insights & Articles', text: 'Explore business insights, industry developments and perspectives on leadership, technology, finance, healthcare, real estate and emerging opportunities.', link: '/insights', cta: 'Explore' },
    { icon: '🧭', title: 'Leadership Profiles', text: 'Discover the journeys, experiences and insights of CEOs, founders, entrepreneurs and influential visionary leaders through exclusive interviews and inspiring stories.', link: '/leadership-profiles', cta: 'Explore' },
    { icon: '🤝', title: 'Network & Connect', text: 'Building connections among visionary leaders, entrepreneurs and professionals through shared knowledge, meaningful conversations and future networking opportunities.', link: '/network', cta: 'Explore' },
    { icon: '🎤', title: 'Events', text: 'Bringing visionary leaders and professionals together through future leadership summits, industry discussions, networking gatherings and recognition platforms.', link: '/events', cta: 'Coming Soon' },
    { icon: '📖', title: 'Magazine', text: 'Discover Beyond the Boardroom, our flagship publication featuring business stories, leadership perspectives, industry insights and inspiring journeys.', link: '/e-magazine', cta: 'Read Magazine' }
  ];

  values = [
    { icon: 'compass', title: 'Independence', text: 'We value independent thinking and responsible journalism. Our editorial decisions are guided by integrity, fairness and professional judgement.' },
    { icon: 'target', title: 'Accuracy', text: 'We are committed to factual, reliable and well-researched content. We verify information, acknowledge sources and correct errors transparently.' },
    { icon: 'clock', title: 'Respect for Readers’ Time', text: 'We value our readers’ time and trust through clear writing, meaningful insights and relevant perspectives.' },
    { icon: 'voices', title: 'Diverse Voices', text: 'We welcome contributions from visionary leaders, entrepreneurs, industry experts and professionals, giving new ideas and perspectives a platform.' },
    { icon: 'eye', title: 'Transparency', text: 'We believe in openness, accountability and honest communication with our readers, contributors and partners.' }
  ];
}
