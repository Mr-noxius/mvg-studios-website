import { useSite } from '../hooks';
import { site } from '../site';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  const { t } = useSite();
  return (
    <div className="contact">
      <div className="contact-intro">
        <h1>{t.contact.title}</h1>
        <p>{t.contact.text}</p>
        <p>
          {t.contact.direct}<br />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
