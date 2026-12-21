// Where the page sends people. The sign-up flow lives in the app, not here.
export const SIGNUP_URL = '/inscription'
export const LOGIN_URL = '/connexion'
export const CONTACT_URL = '/contact'

export const signupFor = (profil) => `${SIGNUP_URL}?profil=${profil}`
