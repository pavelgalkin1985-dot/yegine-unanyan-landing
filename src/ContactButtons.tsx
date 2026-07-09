import { contacts } from './data/contacts';

export default function ContactButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'contact-actions contact-actions--compact' : 'contact-actions'}>
      <a className="button button--primary" href={contacts.telegram.href} target="_blank" rel="noopener noreferrer">
        {compact ? contacts.telegram.compactLabel : contacts.telegram.ctaLabel}
      </a>
      {!compact && contacts.telegram.showHint ? <p className="telegram-flow-note">{contacts.telegram.hint}</p> : null}
      <a className="button" href={contacts.max.href}>
        Написать в MAX
      </a>
      <a className="button button--ghost" href={contacts.vk.href} target="_blank" rel="noopener noreferrer">
        VK
      </a>
      <p className="contact-phone">
        Единый номер связи: <a href={contacts.max.href}>{contacts.max.phoneLabel}</a>
      </p>
    </div>
  );
}
