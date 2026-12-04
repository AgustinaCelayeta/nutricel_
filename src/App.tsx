import { useState } from 'react'
import { CalendarDays, Leaf, Menu, X } from 'lucide-react'
import { Brand, ContactDetails, CvCard, ExternalButton, InquiryForm, Photo } from './components'
import { bookingUrls, contact, links } from './config'
import { cvLanguages, meals, nav, services } from './content.es'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return <>
    <a className="skip" href="#contenido">Saltar al contenido</a>
    <header className="header" onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }}>
      <div className="shell header-inner">
        <Brand />
        <button id="menu-toggle" className="menu-toggle" type="button" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav id="navigation" className={menuOpen ? 'nav open' : 'nav'} aria-label="Navegación principal">
          {nav.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="button header-cta" href="#servicios" onClick={() => setMenuOpen(false)}>Reserva tu consulta</a>
        </nav>
      </div>
    </header>
    <main id="contenido">
      <section id="inicio" className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Agustina Sol Celayeta <span className="hero-role">· Nutricionista 🇦🇷 en 🇪🇸</span></p>
          <h1 id="hero-title">Somos lo que <br className="desktop-break" /> comemos, <em>pero también cómo nos cuidamos.</em></h1>
          <p className="hero-description">Nutrición para la vida real, con hábitos sostenibles y sin dietas restrictivas. Aprende a cuidar tu salud desde la alimentación.</p>
          <a className="button" href="#servicios"><CalendarDays size={18} /> Reserva tu consulta</a>
        </div>
        <div className="hero-media">
          <div className="hero-photo"><Photo file="agustina-hero.jpg" fallback="hero-table.jpg" alt="Agustina Sol Celayeta" fallbackAlt="Higos frescos, peras y ramas de olivo en una mesa mediterránea" eager /></div>
          <div className="hero-caption"><Leaf size={17} /> Nutrición sin dietas</div>
        </div>
      </section>

      <section id="servicios" className="services band" aria-labelledby="services-title">
        <div className="shell">
          <div className="section-lead centered"><p className="eyebrow">Servicios</p><h2 id="services-title">Encuentra el acompañamiento <em>que necesitas</em></h2></div>
          <div className="service-grid">{services.map(item => <article className="service-card" key={item.id}>
            <span className="service-icon"><item.icon size={25} strokeWidth={1.5} /></span>
            <h3>{item.title}</h3><p>{item.description}</p>
            <a className="button outline" href={bookingUrls[item.id] || (
              contact.whatsappUrl + '?text=' + encodeURIComponent('Hola, Agustina. Me interesa este servicio: ' + item.title + '.')
            )} target="_blank" rel="noopener noreferrer" aria-describedby={'booking-note-' + item.id}>{item.action}</a>
            <small className="booking-note" id={'booking-note-' + item.id}>{bookingUrls[item.id]
              ? 'Abre Google Calendar en otra pestaña.'
              : 'Agenda en línea pendiente. Este botón abre WhatsApp.'}</small>
          </article>)}</div>
        </div>
      </section>

      <section id="sobre-mi" className="shell split section" aria-labelledby="about-title">
        <div className="about-photo"><Photo file="agustina-about.jpg" fallback="food-market.jpg" alt="Retrato de Agustina Sol Celayeta" /></div>
        <div className="section-copy"><p className="eyebrow">Sobre mí</p><h2 id="about-title">Hola, soy <em>Agustina</em></h2>
          <p>Soy Agustina Sol Celayeta, nutricionista y apasionada por ayudar a las personas a construir una relación saludable con la alimentación.</p>
          <p>Creo en una nutrición flexible, consciente y adaptada a la vida real. Mi objetivo es acompañarte a incorporar hábitos sostenibles, disfrutar de la comida y cuidar tu salud sin restricciones innecesarias.</p>
          <p className="quote">Porque no se trata de comer perfecto, sino de aprender a cuidarte.</p>
        </div>
      </section>

      <section className="gallery-section band" aria-labelledby="food-title">
        <div className="shell">
          <div className="section-lead centered"><h2 id="food-title">Comer bien también <em>es disfrutar.</em></h2><p>Una alimentación saludable no tiene que ser complicada. Se trata de encontrar el equilibrio, disfrutar de la comida y construir hábitos que puedas mantener toda la vida.</p></div>
          <div className="gallery">{meals.map(([file, label]) => <figure key={file}><Photo file={file + '.jpg'} alt={label} /></figure>)}</div>
        </div>
      </section>

      <section id="recetario" className="section shell split recipe" aria-labelledby="recipe-title">
        <div className="section-copy"><p className="eyebrow">Mi recetario</p><h2 id="recipe-title">Inspiración para <em>disfrutar de la comida</em></h2>
          <p>Recetas fáciles, ricas y nutritivas para incorporar a tu día a día. Porque comer saludable también significa disfrutar.</p>
          <ExternalButton url={links.recipes}>Consigue mi recetario</ExternalButton>
        </div>
        <div className="book-stage"><div className="book"><Photo file="food-porridge.jpg" alt="" /><span>Recetas para<br /><em>disfrutar</em><small>AGUSTINA SOL CELAYETA</small></span></div></div>
      </section>

      <section className="shell" aria-labelledby="shop-title"><div className="shop split">
        <div className="section-copy"><p className="eyebrow">Prozis · Enlace de afiliación</p><h2 id="shop-title">Mis productos <em>recomendados</em></h2>
          <p>Descubre productos y complementos que pueden acompañarte en tu día a día.</p><ExternalButton url={links.prozis}>Descubre Prozis</ExternalButton>
        </div>
        <div className="shop-photo"><Photo file="food-market.jpg" alt="Ingredientes frescos y aceite de oliva en una mesa" /></div>
      </div></section>

      <section id="cv" className="section shell" aria-labelledby="cv-title">
        <div className="section-lead centered"><p className="eyebrow">Currículum</p><h2 id="cv-title">Conoce mi <em>trayectoria</em></h2></div>
        <div className="cv-grid">{cvLanguages.map(language => <CvCard key={language[0]} language={language} />)}</div>
      </section>

      <section id="contacto" className="contact band" aria-labelledby="contact-title">
        <div className="shell split">
          <div className="section-copy"><p className="eyebrow">Contacto</p><h2 id="contact-title">¿Empezamos?</h2>
            <p>Estoy aquí para acompañarte en este camino hacia una alimentación más consciente y saludable.</p><ContactDetails />
          </div>
          <InquiryForm />
        </div>
      </section>
    </main>
    <footer><div className="shell"><div className="footer-main"><div><Brand /><p>Nutricionista 🇦🇷 en 🇪🇸</p><ContactDetails /></div>
      <nav aria-label="Navegación del pie de página">{nav.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}</nav></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Agustina Sol Celayeta</span>{contact.privacyUrl ? <a href={contact.privacyUrl}>Política de privacidad</a> : <span>Política de privacidad próximamente</span>}</div>
    </div></footer>
  </>
}
