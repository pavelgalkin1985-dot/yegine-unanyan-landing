import { contacts } from '../../data/contacts';
import { ContactButtons } from '../ui/ContactButtons';

export function FinalCtaSection() {
  return (
    <section className="final-cta" id="contacts">
      <p className="eyebrow">Первый шаг</p>
      <h2>Сделайте первый шаг к решению проблемы уже сегодня</h2>
      <p>
        Это может быть короткое сообщение. Не нужно заранее идеально формулировать запрос - достаточно написать, что вы хотите записаться на первичную консультацию.
      </p>
      <p>Выберите удобный способ связи: Telegram, MAX или VK.</p>
      <ContactButtons />
      <div className="message-hint">
        <span>Подсказка первого сообщения</span>
        <p>{contacts.firstMessage}</p>
      </div>
    </section>
  );
}
