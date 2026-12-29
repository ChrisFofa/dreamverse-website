import { groupEmail, nomoaEmail } from './contact';
import { SiteFrame } from './SiteFrame';
import { Band } from './ui';

export function PrivacyPage() {
  return (
    <SiteFrame>
      <Band>
        <div className="prose policy">
          <h1>Privacy</h1>
          <p className="lead">The short version: this website does not track you, set cookies or send us what you type.</p>
          <p className="muted">Last updated 29 December 2026</p>

          <h2>When you browse</h2>
          <p>
            We do not use analytics, advertising or cookies. The site is hosted on GitHub Pages, and GitHub may log technical details such as your IP address to keep its service secure. See <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a>.
          </p>

          <h2>When you use a form</h2>
          <p>
            Our forms write a message and open it in WhatsApp or your email app. Nothing reaches us until you press send there. WhatsApp and your email provider handle the message under their own privacy policies.
          </p>

          <p>
            If you add products to your list in the kit catalogue, the list is kept in your own browser until you close the tab. We cannot see it.
          </p>

          <h2>When you message us</h2>
          <p>
            We receive your contact details and whatever you choose to tell us. We use them to answer you and to plan the trip, event or training you asked about. We do not sell them. If someone else needs them to deliver what you asked for, such as a lodge or a venue, we will tell you first.
          </p>
          <p>We keep messages for as long as we need them to deal with your enquiry and to meet any legal duties.</p>

          <h2>Your choices</h2>
          <p>
            You can ask what we hold about you, or ask us to correct or delete it. Write to <a href={`mailto:${groupEmail}`}>{groupEmail}</a>, or to <a href={`mailto:${nomoaEmail}`}>{nomoaEmail}</a> about a trip.
          </p>

          <h2>Children</h2>
          <p>If you are under 18, please ask a parent, guardian or teacher to contact us for you.</p>
        </div>
      </Band>
    </SiteFrame>
  );
}
