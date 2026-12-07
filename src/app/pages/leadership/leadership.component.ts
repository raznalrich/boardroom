import { Component, signal, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { leaderImageUrl, leaderSlug } from '../../core/data/leaders.data';
import { LeadersService } from '../../core/data/leaders.service';

@Component({
  selector: 'app-leadership',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './leadership.component.html',
  styleUrls: ['./leadership.component.scss'],
  host: { class: 'pg' }
})
export class LeadershipComponent {
  regions = ['All', 'UAE', 'Saudi Arabia', 'India', 'Global'];
  active = signal('All');

  leaders = inject(LeadersService).all;

  filtered = computed(() => this.active() === 'All' ? this.leaders() : this.leaders().filter(l => l.region === this.active()));
  /** Words, not figures, while the platform is new; real counts can replace these later. */
  stats = [
    { v: 'Leadership', l: 'Stories & Insights' },
    { v: 'Global', l: 'Leadership Perspectives' },
    { v: 'Across', l: 'Diverse Industries' },
    { v: 'Inspiring', l: 'Leaders & Changemakers' }
  ];

  slug = leaderSlug;

  url(id: string): string { return leaderImageUrl(id); }
}
