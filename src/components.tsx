import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Download, Instagram, Mail, MessageCircle, Sprout } from 'lucide-react'
import { asset, bookingUrls, contact } from './config'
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
    <li><Mail size={18} /> {contact.email ? <a href={'mailto:' + contact.email}>{contact.email}</a> : <span>Email próximamente</span>}</li>
    <li><Instagram size={18} /> {contact.instagramUrl ? <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a> : <span>Instagram próximamente</span>}</li>
    <li><MessageCircle size={18} /> {contact.whatsappUrl ? <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">Hablemos por WhatsApp</a> : <span>WhatsApp próximamente</span>}</li>
  </ul>
}

export function InquiryForm({ service, onServiceChange }: { service: string; onServiceChange: (value: string) => void }) {
  const bookingUrl = bookingUrls[service]
  const [status, setStatus] = useState('')
  const [draft, setDraft] = useState('')

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const title = services.find(item => item.id === service)?.title ?? 'Consulta general'
    const message = 'Nombre: ' + fields.get('name') + '\nEmail: ' + fields.get('email') +
      '\nMotivo: ' + title + '\n\n' + fields.get('message')

    setDraft(message)
    setStatus('')
    if (contact.email) {
      window.location.href = 'mailto:' + contact.email + '?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(message)
      setStatus('El mensaje está listo para enviar desde tu aplicación de correo.')
    }
  }

  return <form className="inquiry" onSubmit={prepareMessage} onChange={() => { setDraft(''); setStatus('') }}>
    <div className="form-grid">
      <label>Nombre<input name="name" autoComplete="name" required placeholder="Tu nombre" /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required placeholder="tu@email.com" /></label>
    </div>
    <label>Motivo de contacto<select name="service" value={service} onChange={event => onServiceChange(event.target.value)}>
      <option value="">Consulta general</option>
      {services.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
    </select></label>
    {bookingUrl && <ExternalButton url={bookingUrl}>Ver fechas y horarios</ExternalButton>}
    <label>Mensaje<textarea name="message" rows={4} required placeholder="Cuéntame cómo puedo acompañarte" /></label>
    {!contact.email && <small className="form-note">El canal de correo está pendiente de activación. Puedes preparar y copiar tu mensaje.</small>}
    <button className="button" type="submit">{contact.email ? 'Abrir en mi correo' : 'Preparar mensaje'}</button>
    <p className="form-status" role="status">{status}</p>
    {draft && <div className="draft"><label>Tu mensaje<textarea readOnly rows={5} value={draft} /></label>
      <button type="button" className="button outline" onClick={async () => {
        try {
          await navigator.clipboard.writeText(draft)
          setStatus('Mensaje copiado.')
        } catch {
          setStatus('Selecciona el texto del borrador para copiarlo manualmente.')
        }
      }}>Copiar mensaje</button></div>}
  </form>
}
