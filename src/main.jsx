import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const TELEGRAM_URL = 'https://t.me/pdgrnaya?text=%D0%A5%D0%BE%D1%87%D1%83%20%D0%BF%D1%80%D0%B8%D0%B4%D0%B1%D0%B0%D1%82%D0%B8%20%D0%BA%D1%83%D1%80%D1%81';
const INSTAGRAM_URL = 'https://www.instagram.com/natmvis/';
const videos = {
  works: '/videos/IMG_0986.MOV',
  audience: '/videos/IMG_3644.MOV',
  format: '/videos/IMG_0987.MOV',
};

const modules = [
  ['01. AI TOOLS & WORKFLOW', 'Знайомство з необхідними AI-інструментами, інтерфейсами та налаштуваннями. Організація робочого процесу.'],
  ['02. IDEA, REFERENCES & CONCEPT DEVELOPMENT', 'Пошук ідей, розробка концепцій, робота з референсами, створення moodboard.'],
  ['03. AI IMAGE GENERATION', 'Створення персонажів, образів, локацій та ключових кадрів для майбутнього відео.'],
  ['04. AI VIDEO GENERATION', 'Робота з відеогенераторами, перенесення зображень у відео, промпти для руху камери та створення окремих сцен.'],
  ['05. CINEMATIC STORYTELLING', 'Композиція, плани, ракурси, послідовність кадрів та побудова візуальної історії.'],
  ['06. EDITING & SOUND', 'Монтаж, робота зі звуком та фінальна збірка відео.'],
  ['07. AI PRODUCT TRANSFER', 'Практика перенесення реальних товарів на AI-модель. Практичні приклади на основі fashion та lingerie.'],
  ['08. AI PHOTOSHOOT CREATION', 'Створення AI-фотосесій для себе зі своєю зовнішністю або для інших людей.'],
];

const faqItems = [
  ['Що знадобиться для проходження навчання?', 'Підписка на Higgsfield для AI-генерацій, а також ChatGPT або Claude для роботи з ідеями та промптами.'],
  ['Скільки триває доступ до навчання?', 'Доступ до всіх уроків і навчальних матеріалів залишається у вас назавжди.'],
  ['Чи підійде курс новачкам?', 'Так! Навчання підійде навіть тим, хто раніше не працював з AI. Ми поступово пройдемо шлях від ідеї до готового відео.'],
  ['Чи буде навчання корисним, якщо я вже працюю з AI?', 'Так. Я покажу власний творчий процес, підхід до створення візуальних концепцій, зображень і відео. Якщо вам близький мій стиль та подобаються мої роботи, вам буде цікаво познайомитися з моїм підходом до створення AI-відео.'],
  ['Коли я отримаю доступ до курсу?', 'Одразу після оплати ви отримаєте доступ до закритого Telegram-каналу з усіма уроками та матеріалами.'],
  ['У якому форматі проходитиме навчання?', 'Записані відеоуроки з демонстрацією робочого процесу на екрані, а також додаткові PDF-файли та корисні матеріали.'],
  ['Як відбуватиметься розбір фінальної роботи?', 'Ви зможете надіслати мені свою фінальну відеороботу в Telegram, щоб ми розібрали її та обговорили можливості для покращення.'],
];

const sectionLinks = [
  ['01', 'hero'], ['02', 'works'], ['03', 'audience'], ['04', 'format'],
  ['05', 'program'], ['06', 'ready'], ['07', 'footer'],
];

function Video({ src, className = '', poster, ...props }) {
  return <video className={`video ${className}`} src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" {...props} />;
}

function PurchaseLink({ className = '', children }) {
  return (
    <a
      className={className}
      href={TELEGRAM_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Відкрити Telegram для придбання курсу"
    >{children}</a>
  );
}

function App() {
  const [openFaq, setOpenFaq] = useState(null);
  return (
    <>
      <nav className="section-nav" aria-label="Навігація по розділах">
        {sectionLinks.map(([number, id]) => <a href={`#${id}`} key={id} aria-label={`Розділ ${number}`} title={number}><span>{number}</span></a>)}
      </nav>

      <main>
        <section className="hero section-dark" id="hero">
          <div className="hero-note serif"><span>ВІД ПЕРШОЇ ІДЕЇ ДО ГОТОВОЇ</span><span>РОБОТИ</span></div>
          <h1 className="hero-title"><span>AI</span><span>VIDEO</span><span>CREATION</span></h1>
          <a className="hero-scroll" href="#works" aria-label="Перейти до Selected Works"><span>↓</span></a>
        </section>

        <section className="works section-dark" id="works">
          <Video src={videos.works} className="works-video" />
          <h2 className="works-title display">SELECTED<br />WORKS</h2>
          <div className="works-copy serif">
            <p>Цей курс - про створення відео за допомогою AI.</p>
            <p>Ти навчишся розробляти ідеї та візуальні концепції, створювати зображення, перетворювати їх на відео та збирати окремі сцени в цілісний проєкт.</p>
            <p>Навчання побудоване навколо практики та мого особистого творчого процесу.</p>
          </div>
        </section>

        <section className="audience section-dark" id="audience">
          <Video src={videos.audience} className="audience-video" />
          <div className="audience-content">
            <h2 className="display">WHO IS THIS<br />COURSE FOR?</h2>
            <div className="audience-points serif">
              <p>— Для тих, хто хоче навчитися створювати AI-відео з нуля.</p>
              <p>— Для тих, хто вже експериментує з AI.</p>
              <p>— Для тих, хто хоче створювати візуальний контент для власних проєктів або брендів.</p>
            </div>
          </div>
        </section>

        <section className="format section-dark" id="format">
          <Video src={videos.format} className="format-video" />
          <h2 className="format-title display">LEARNING<br />FORMAT</h2>
          <ul className="format-points">
            <li>— Записані відеоуроки в Telegram з демонстрацією робочого процесу на екрані.</li>
            <li>— Практичні приклади та додаткові навчальні матеріали.</li>
            <li>— Навчання у власному темпі.</li>
            <li>— Відгук на фінальну відеороботу</li>
          </ul>
        </section>

        <section className="program section-dark" id="program">
          <h2 className="display program-title">THE<br />PROGRAM</h2>
          <div className="module-list">
            {modules.map(([title, text]) => <article className="module" key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section className="faq section-dark" id="faq">
          <h2 className="display faq-title">FAQ</h2>
          <div className="faq-list">
            {faqItems.map(([question, answer], index) => (
              <article className="faq-item" key={question}>
                <button
                  className="faq-question"
                  type="button"
                  aria-expanded={openFaq === index}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span>{question}</span>
                  <span className="faq-indicator" aria-hidden="true">{openFaq === index ? '−' : '+'}</span>
                </button>
                <div className="faq-answer serif" id={`faq-answer-${index}`} hidden={openFaq !== index}>
                  <p>{answer}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="ready section-dark" id="ready">
          <h2 className="display">READY TO CREATE?</h2>
          <div className="price-card" aria-label="Course price €150">
            <div className="price-label">COURSE PRICE</div>
            <div className="price-amount">€ 150</div>
            <PurchaseLink className="price-buy">ПРИДБАТИ</PurchaseLink>
          </div>
          <div className="ready-copy serif">
            <p>Перетвори свої ідеї на відео.</p>
            <p>Почни створювати власні реалістичні fashion AI-відео від першої концепції до фінального монтажу.</p>
          </div>
        </section>

        <footer className="footer" id="footer">
          <PurchaseLink className="footer-cta display">КУПИТИ ЗАРАЗ</PurchaseLink>
          <p className="footer-instructions serif">Натискай «КУПИТИ ЗАРАЗ», напиши в Telegram «Хочу придбати курс» та після оплати отримай доступ до закритого Telegram-каналу з усіма уроками.</p>
          <a className="social" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram">
            <span>SOCIAL</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle className="insta-dot" cx="18" cy="6" r="1"/></svg>
          </a>
          <a className="footer-brand display" href="#hero">NATMVIS</a>
        </footer>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
