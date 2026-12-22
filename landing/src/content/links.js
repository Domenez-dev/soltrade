// Where the page sends people. The sign-up flow lives in the app, not here.
export const SIGNUP_URL = '/inscription'
export const LOGIN_URL = '/connexion'
export const CONTACT_EMAIL = 'contact@soltrade.dz'
export const CONTACT_URL = `mailto:${CONTACT_EMAIL}`
export const WHATSAPP_NUMBER = '+213 557 52 04 13'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}`

export const signupFor = (profil) => `${SIGNUP_URL}?profil=${profil}`
