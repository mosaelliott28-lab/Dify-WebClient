import 'server-only'

import { cookies, headers } from 'next/headers'
import Negotiator from 'negotiator'
import { match } from '@formatjs/intl-localematcher'
import type { Locale } from '.'
import { i18n } from '.'

export const getLocaleOnServer = async (): Promise<Locale> => {
  // @ts-expect-error locales are readonly
  const locales: string[] = i18n.locales

  let languages: string[] = []

  // Get locale from cookie
  const localeCookie = (await cookies()).get('locale')

  if (localeCookie?.value && localeCookie.value !== '*') {
    languages = [localeCookie.value]
  }

  if (!languages.length) {
    // Transform headers into a plain object
    const negotiatorHeaders: Record<string, string> = {}
    const headersList = await headers()

    headersList.forEach((value, key) => {
      negotiatorHeaders[key] = value
    })

    // Remove wildcard language preferences
    languages = new Negotiator({
      headers: negotiatorHeaders,
    })
      .languages()
      .filter(language => language !== '*')
  }

  // Fall back to English if no valid preference exists
  if (!languages.length) {
    return i18n.defaultLocale
  }

  // Match the preferred language
  const matchedLocale = match(
    languages,
    locales,
    i18n.defaultLocale,
  ) as Locale

  return matchedLocale
}
