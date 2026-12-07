import { Component, inject, input, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SubscribersService } from '../../core/data/subscribers.service';

/**
 * "Subscribe to Our Newsletter" block. Saves name + email to the Supabase `subscribers` table with source 'Newsletter';
 * the list is visible (and exportable as CSV) in Admin -> Subscribers.
 *  - variant 'band'   : full-width section (home page)
 *  - variant 'inline' : compact card (bottom of articles / insights)
 */
@Component({
  selector: 'app-newsletter-signup',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './newsletter-signup.component.html',
  styleUrls: ['./newsletter-signup.component.scss']
})
export class NewsletterSignupComponent {
  private subscribers = inject(SubscribersService);

  readonly variant = input<'band' | 'inline'>('band');

  name = '';
  email = '';
  readonly sending = signal(false);
  readonly error = signal('');
  readonly done = signal(false);

  async submit(form: NgForm): Promise<void> {
    if (form.invalid || this.sending()) return;
    this.sending.set(true);
    this.error.set('');
    // 'duplicate' (already on the list) counts as success, so we never reveal who is subscribed.
    const result = await this.subscribers.add(this.name, this.email, 'Newsletter');
    this.sending.set(false);
    if (result === 'error') {
      this.error.set('Something went wrong. Please try again.');
      return;
    }
    this.done.set(true);
  }
}
