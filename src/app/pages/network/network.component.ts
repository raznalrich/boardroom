import { Component, HostListener, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsService } from '../../core/data/forms.service';

@Component({
  selector: 'app-network',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './network.component.html',
  styleUrls: ['./network.component.scss'],
  host: { class: 'pg' }
})
export class NetworkComponent {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private forms = inject(FormsService);
  sending = signal(false);
  error = signal('');

  /** What the network offers. No figures are shown while the community is new. */
  highlights = ['A Growing Professional Community', 'Global Networking Opportunities', 'Curated Business Gatherings', 'Cross-Border Connections'];

  /** Regions we focus on (matches the About page: rooted in the UAE, voices from five regions). */
  regions = [
    { name: 'United Arab Emirates', note: 'Our home base' },
    { name: 'Middle East', note: 'GCC and the wider region' },
    { name: 'Asia', note: 'Including India and South-East Asia' },
    { name: 'Africa', note: 'Emerging markets and growth stories' },
    { name: 'Europe', note: 'Established business centres' },
    { name: 'The Americas', note: 'North and South America' }
  ];

  /** Membership application pop-up. */
  modalOpen = signal(false);
  submitted = signal(false);
  name = '';
  phone = '';
  email = '';

  /** 7–15 digits; allows +, spaces, dashes and brackets. */
  readonly phonePattern = /^\+?[0-9\s\-()]{7,18}$/;

  constructor() {
    // Arriving from "Apply for Membership" elsewhere on the site (/network?apply=1) opens the pop-up straight away.
    if (this.route.snapshot.queryParamMap.has('apply')) {
      this.modalOpen.set(true);
    }
  }

  open(): void {
    this.submitted.set(false);
    this.modalOpen.set(true);
  }

  @HostListener('document:keydown.escape')
  close(): void {
    if (!this.modalOpen()) return;
    this.modalOpen.set(false);
    // Drop ?apply=1 so a refresh doesn't reopen the pop-up.
    if (this.route.snapshot.queryParamMap.has('apply')) {
      this.router.navigate([], { queryParams: { apply: null }, queryParamsHandling: 'merge', replaceUrl: true });
    }
  }

  async submit(form: NgForm): Promise<void> {
    if (form.invalid || this.sending()) return;
    this.sending.set(true);
    this.error.set('');
    const err = await this.forms.submitMembership({ name: this.name, phone: this.phone, email: this.email });
    this.sending.set(false);
    if (err) {
      this.error.set(err);
      return;
    }
    this.submitted.set(true);
  }

  finish(): void {
    this.name = this.phone = this.email = '';
    this.close();
  }
}
