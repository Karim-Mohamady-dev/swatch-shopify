import { useState } from 'react'
import { ArrowRight, ShoppingBag } from '@phosphor-icons/react'
import { detectLang, dicts, storeLang, type Lang } from './i18n'
import { CookieBanner, LangToggle, LegalDialog, Reveal, SiteForm, useDirLang } from './lib/ui'

const SLUG = 'swatch-shopify'
const BRAND = 'STRAPROOM'
const VARIANT = 'b'

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const [menu, setMenu] = useState(false)
  const [legal, setLegal] = useState<'privacy' | 'terms' | null>(null)
  const [cart, setCart] = useState(0)
  const [category, setCategory] = useState(0)
  useDirLang(lang)
  const t = dicts[lang]

  const toggleLang = () => {
    const next: Lang = lang === 'en' ? 'ar' : 'en'
    setLang(next)
    storeLang(next)
  }

  const anchors = ['#shop', '#lookbook', '#newsletter']

  return (
    <div className="b3">
      <a className="skip" href="#top">
        {t.nav.skip}
      </a>

      <header className="b3-nav">
        <div className="wrap b3-nav-inner">
          <nav className="b3-links" aria-label={BRAND}>
            {t.nav.links.map((label, index) => (
              <a key={label} href={anchors[index]}>
                {label}
              </a>
            ))}
          </nav>
          <a className="b3-brand" href="#top">
            {BRAND}
          </a>
          <div className="b3-actions">
            <LangToggle lang={lang} label={t.nav.lang} onToggle={toggleLang} />
            <button type="button" className="b3-cart" aria-label={t.nav.cart}>
              <ShoppingBag size={17} weight="bold" />
              <span>{cart}</span>
            </button>
            <button
              type="button"
              className="b3-burger"
              aria-label={menu ? t.nav.close : t.nav.menu}
              onClick={() => setMenu(!menu)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        {menu ? (
          <div className="b3-mobile">
            {t.nav.links.map((label, index) => (
              <a key={label} href={anchors[index]} onClick={() => setMenu(false)}>
                {label}
              </a>
            ))}
          </div>
        ) : null}
      </header>

      <main id="top">
        <section className={`b3-hero b3-hero-${VARIANT}`}>
          <div className="wrap b3-hero-inner">
            <Reveal className="b3-hero-photo">
              <img src="/photos/hero.jpg" alt={t.hero.photoAlt} />
              <div className="b3-tag">
                <span>{t.hero.badge.label}</span>
                <strong>{t.hero.badge.value}</strong>
              </div>
            </Reveal>
            <Reveal delay={70} className="b3-hero-copy">
              <span className="eyebrow">{t.hero.eyebrow}</span>
              <h1 className="display b3-title">{t.hero.title}</h1>
              <p className="lede">{t.hero.subtitle}</p>
              <div className="b3-hero-actions">
                <a className="btn" href="#shop">
                  {t.hero.cta} <ArrowRight size={14} weight="bold" />
                </a>
                <a className="btn btn-ghost" href="#lookbook">
                  {t.hero.secondary}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <div className="b3-cats">
          <div className="wrap b3-cats-inner">
            {t.categories.items.map((item, index) => (
              <button
                key={item}
                type="button"
                className={category === index ? 'is-on' : ''}
                onClick={() => setCategory(index)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <section id="shop" className="b3-shop">
          <div className="wrap">
            <Reveal className="b3-shop-head">
              <div>
                <span className="eyebrow">{t.products.eyebrow}</span>
                <h2 className="h2">{t.products.title}</h2>
              </div>
              <p className="small b3-shop-intro">{t.products.intro}</p>
            </Reveal>
            <div className="b3-grid">
              {t.products.items.map((item, index) => (
                <Reveal key={item.name} delay={index * 40} className="b3-card">
                  <div className="b3-card-photo">
                    <img src={`/photos/p${(index % 6) + 1}.jpg`} alt={item.name} loading="lazy" />
                    {item.tag ? <span className="b3-card-tag">{item.tag}</span> : null}
                  </div>
                  <div className="b3-card-body">
                    <h3>{item.name}</h3>
                    <p className="small">{item.meta}</p>
                    <div className="b3-card-foot">
                      <span className="b3-price">{item.price}</span>
                      <button type="button" onClick={() => setCart(cart + 1)}>
                        {t.products.addLabel}
                      </button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="b3-spot">
          <div className="wrap b3-spot-inner">
            <Reveal className="b3-spot-photo">
              <img src="/photos/story.jpg" alt={t.spotlight.photoAlt} loading="lazy" />
            </Reveal>
            <Reveal delay={70} className="b3-spot-copy">
              <span className="eyebrow">{t.spotlight.eyebrow}</span>
              <h2 className="h2">{t.spotlight.title}</h2>
              <p className="lede">{t.spotlight.body}</p>
              <dl className="b3-specs">
                {t.spotlight.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="b3-spot-foot">
                <span className="b3-price b3-price-lg">{t.spotlight.price}</span>
                <button type="button" className="btn" onClick={() => setCart(cart + 1)}>
                  {t.products.addLabel}
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="lookbook" className="b3-look">
          <div className="wrap b3-look-head">
            <Reveal>
              <span className="eyebrow">{t.lookbook.eyebrow}</span>
              <h2 className="h2">{t.lookbook.title}</h2>
            </Reveal>
          </div>
          <div className="b3-look-grid">
            {t.lookbook.items.map((item, index) => (
              <Reveal key={item.caption} delay={index * 60} className="b3-look-item">
                <img src={`/photos/g${index + 1}.jpg`} alt={item.caption} loading="lazy" />
                <p className="small">{item.caption}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="b3-press">
          <div className="wrap">
            <p className="b3-press-title">{t.press.title}</p>
            <div className="b3-press-row">
              {t.press.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="newsletter" className="b3-news">
          <div className="wrap b3-news-inner">
            <Reveal className="b3-news-copy">
              <span className="eyebrow">{t.news.eyebrow}</span>
              <h2 className="h2">{t.news.title}</h2>
              <p className="lede">{t.news.body}</p>
              <p className="small">{t.news.note}</p>
            </Reveal>
            <Reveal delay={70} className="b3-news-form">
              <SiteForm labels={t.form} layout="stacked" />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="b3-footer">
        <div className="wrap b3-footer-inner">
          <div className="b3-footer-brand">
            <p className="b3-brand">{BRAND}</p>
            <p className="small">{t.footer.blurb}</p>
          </div>
          {t.footer.columns.map((column) => (
            <div key={column.title} className="b3-footer-col">
              <h4>{column.title}</h4>
              {column.links.map((link) => (
                <a key={link} href="#top" className="small">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="wrap b3-footer-base">
          <p className="small">{t.footer.copyright}</p>
          <p className="small b3-footer-note">{t.footer.note}</p>
          <div className="b3-legal">
            <button type="button" className="link-btn" onClick={() => setLegal('privacy')}>
              {t.footer.privacy}
            </button>
            <button type="button" className="link-btn" onClick={() => setLegal('terms')}>
              {t.footer.terms}
            </button>
          </div>
        </div>
      </footer>

      <CookieBanner
        slug={SLUG}
        text={t.footer.cookieText}
        accept={t.footer.cookieAccept}
        decline={t.footer.cookieDecline}
        privacyLabel={t.footer.privacy}
        onPrivacy={() => setLegal('privacy')}
      />
      <LegalDialog
        open={legal !== null}
        title={legal === 'terms' ? t.footer.terms : t.footer.privacy}
        body={legal === 'terms' ? t.footer.termsBody : t.footer.privacyBody}
        closeLabel={t.footer.legalClose}
        onClose={() => setLegal(null)}
      />
    </div>
  )
}
