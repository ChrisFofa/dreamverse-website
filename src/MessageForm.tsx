import type { FormEvent, ReactNode } from 'react';
import { emailLink, whatsappLink } from './contact';

type Props = {
  subject: string;
  to?: string;
  /** Turns the filled-in form into the text of the message. */
  compose: (data: FormData) => string;
  children: ReactNode;
};

/**
 * There is no server behind this site, so the form writes the message and hands it
 * to the visitor's WhatsApp or email app. Nothing is stored here.
 */
export function MessageForm({ subject, to, compose, children }: Props) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = compose(new FormData(event.currentTarget));
    const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (button?.value === 'email') {
      window.location.href = emailLink(subject, text, to);
    } else {
      window.open(whatsappLink(`${subject}\n\n${text}`), '_blank', 'noopener');
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      {children}
      <div className="actions">
        <button className="button" type="submit" value="whatsapp">Send on WhatsApp</button>
        <button className="button button-quiet" type="submit" value="email">Send by email</button>
      </div>
      <p className="small">This opens WhatsApp or your email app with the message ready to send. Nothing is stored on this website.</p>
    </form>
  );
}
