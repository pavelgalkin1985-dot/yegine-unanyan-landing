import { contacts } from '../../data/contacts';
import { navItems, specialist } from '../../data/siteContent';

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label={specialist.shortName}>
        <span className="brand-mark">ЕУ</span>
        <span>{specialist.shortName}</span>
      </a>
      <nav className="main-nav" aria-label="Основная навигация">
        {navItems.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href={contacts.telegram.href} target="_blank" rel="noopener noreferrer">
        {contacts.telegram.compactLabel}
      </a>
    </header>
  );
}
