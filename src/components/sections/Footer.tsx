import { specialist } from '../../data/siteContent';
import { ContactButtons } from '../ui/ContactButtons';

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <a className="brand" href="#top">
          <span className="brand-mark">ЕУ</span>
          <span>{specialist.shortName}</span>
        </a>
        <p>{specialist.role}</p>
      </div>
      <ContactButtons compact />
    </footer>
  );
}
