export const contact = {
  email: '',
  instagramUrl: '',
  whatsappUrl: '',
  privacyUrl: '',
}

export const links = {
  prozis: 'https://l.instagram.com/?u=http%3A%2F%2Fprozis.com%2F21YJf&e=AUCAw0p9bk5OE_tEsK_XErCW1t_zgoSxzT0wazbsUrCY5yqWJ_KzYd8LwhaPoP2eIdO45Zj-FIvszIeoky-YOstqIcymQCU9XloQROLcSxkJVxIWso0oaZGKJ1It89TNJTmzNt7Zfu8TqIC-DeZni40a4Ww',
  recipes: 'https://tr.ee/CxrPPdWbum',
}

export const bookingUrls: Record<string, string> = {
  consulta: '',
  plan: '',
  antropometria: '',
}

export const asset = (path: string) => import.meta.env.BASE_URL + path
