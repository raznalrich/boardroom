import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENT_CATEGORIES, EVENT_PARTNER_ROLES } from '../../core/data/event-categories';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.scss'],
  host: { class: 'pg' }
})
export class EventsComponent {
  /** Event formats we plan to run; no dates or listings are shown until events are announced. */
  categories = EVENT_CATEGORIES;
  /** Sponsors, speakers and corporate partners we invite to get in touch. */
  partnerRoles = EVENT_PARTNER_ROLES;
}
