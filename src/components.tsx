import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Download, Instagram, Mail, MessageCircle, Sprout } from 'lucide-react'
import { asset, contact } from './config'
import { cvLanguages, services } from './content.es'

export function Brand() {
  return <a className="brand" href="#inicio"><span className="brand-mark"><Sprout size={24} /></span><span>Agustina Sol<small>CELAYETA · NUTRICIONISTA</small></span></a>
}

export function Photo({ file, fallback, alt, fallbackAlt = '', eager = false }: {
  file: string
  fallback?: string
  alt: string
  fallbackAlt?: string
  eager?: boolean
}) {
  const [unavailable, setUnavailable] = useState(false)
  const source = unavailable ? fallback : file

  return source ? <img src={asset('images/' + source)} alt={unavailable ? fallbackAlt : alt}
    loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined}
    decoding="async" onError={() => setUnavailable(true)} /> : null
}

export function ExternalButton({ url, children }: { url: string; children: ReactNode }) {
  return <a className="button" href={url} target="_blank" rel="noopener noreferrer">{children}</a>
}

export function CvCard({ language }: { language: typeof cvLanguages[number] }) {
  const [code, flag, label] = language
  const url = asset('cv/cv-agustina-' + code + '.pdf')
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    void fetch(url, { method: 'HEAD', signal: controller.signal }).then(response => {
      setAvailable(response.ok && /^application\/pdf\b/i.test(response.headers.get('content-type') ?? ''))
    }).catch(() => undefined)
    return () => controller.abort()
  }, [url])

  return <div className="cv-card"><span className="flag" aria-hidden="true">{flag}</span><div><h3 lang={code}>{label}</h3>
    {available ? <a href={url} target="_blank" rel="noopener noreferrer" aria-label={'Abrir CV en ' + label}><Download size={15} /> Ver PDF</a> : <span>Disponible próximamente</span>}</div></div>
}

export function ContactDetails() {
  return <ul className="contact-links">
    <li><Mail size={18} /> <a href={'mailto:' + contact.email}>{contact.email}</a></li>
    <li><Instagram size={18} /> <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a></li>
    <li><MessageCircle size={18} /> <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp · {contact.whatsappNumber}</a></li>
  </ul>
}

export function InquiryForm() {
  const [draft, setDraft] = useState('')

  function openEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const title = services.find(item => item.id === fields.get('service'))?.title ?? 'Consulta general'
    const message = 'Nombre: ' + fields.get('name') + '\nEmail: ' + fields.get('email') +
      '\nMotivo: ' + title + '\n\n' + fields.get('message')

    setDraft(message)
    window.location.href = 'mailto:' + contact.email +
      '?subject=' + encodeURIComponent('Nutricel · ' + title) + '&body=' + encodeURIComponent(message)
  }

  return <form className="inquiry" onSubmit={openEmail} onChange={() => setDraft('')}>
    <div className="form-grid">
      <label>Nombre<input name="name" autoComplete="name" required maxLength={120} placeholder="Tu nombre" /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="tu@email.com" /></label>
    </div>
    <label>Motivo de contacto<select name="service">
      <option value="">Consulta general</option>
      {services.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
    </select></label>
    <label>Mensaje<textarea name="message" rows={4} required maxLength={1500} placeholder="Cuéntame cómo puedo acompañarte" /></label>
    <small className="form-note" id="email-note">El formulario prepara un borrador en tu aplicación de correo. Envía el mensaje desde allí.</small>
    <button className="button" type="submit" aria-describedby="email-note">Abrir en mi correo</button>
    {draft && <div className="draft"><label>Si tu aplicación de correo no se abre, copia este borrador<textarea readOnly rows={5} value={draft} /></label></div>}
  </form>
}
