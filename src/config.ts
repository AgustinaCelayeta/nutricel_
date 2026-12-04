export const contact = {
  email: 'Consultas.nutricel@gmail.com',
  instagramUrl: 'https://www.instagram.com/nutri.cel/',
  whatsappUrl: 'https://wa.me/34617913717',
  whatsappNumber: '+34617913717',
  privacyUrl: '',
}

export const links = {
  prozis: 'https://l.instagram.com/?u=http%3A%2F%2Fprozis.com%2F21YJf&e=AUCAw0p9bk5OE_tEsK_XErCW1t_zgoSxzT0wazbsUrCY5yqWJ_KzYd8LwhaPoP2eIdO45Zj-FIvszIeoky-YOstqIcymQCU9XloQROLcSxkJVxIWso0oaZGKJ1It89TNJTmzNt7Zfu8TqIC-DeZni40a4Ww',
  recipes: 'https://tr.ee/CxrPPdWbum',
}

// Enlaces públicos de las páginas de reserva de Google Calendar.
const sharedBookingUrl = 'https://calendar.app.google/LqXW12o5Mc2tpDvF9'
const consultationBookingUrl = sharedBookingUrl
const nutritionPlanBookingUrl = sharedBookingUrl
const anthropometryBookingUrl = sharedBookingUrl

export const bookingUrls = {
  consulta: consultationBookingUrl,
  plan: nutritionPlanBookingUrl,
  antropometria: anthropometryBookingUrl,
}

export const asset = (path: string) => import.meta.env.BASE_URL + path
