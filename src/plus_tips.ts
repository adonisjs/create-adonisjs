/*
 * create-adonisjs
 *
 * (c) AdonisJS
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

/**
 * A tip about an AdonisJS Plus offer. A tip of a feature pack gives the
 * slug of its pack, and its link depends on the stack of the starter kit.
 * Any other tip gives a fixed URL.
 */
export type PlusTip = { text: string; pack: string } | { text: string; url: string }

/**
 * The tips that are printed after a new project is created. Each run
 * prints one of them at random.
 */
export const plusTips: PlusTip[] = [
  {
    text: "Building a SaaS? The Workspaces pack adds teams, roles and email invites, and keeps each team's data apart.",
    pack: 'workspaces',
  },
  {
    text: 'Sign up, log in and email verification, ready for your agent.',
    pack: 'auth',
  },
  {
    text: 'Add authenticator codes and recovery codes to your login.',
    pack: 'two-factor',
  },
  {
    text: 'Let users sign in with a fingerprint or a face.',
    pack: 'passkeys',
  },
  {
    text: 'Sign in with Google, GitHub and more.',
    pack: 'social-auth',
  },
  {
    text: 'Password reset by email, without leaking which emails exist.',
    pack: 'forgot-password',
  },
  {
    text: 'A settings page to change the name, email and password.',
    pack: 'email-password-management',
  },
  {
    text: 'Agent writing almost-right AdonisJS code? Flow teaches it the conventions and reviews each pull request.',
    url: 'https://plus.adonisjs.com/flow',
  },
]

/**
 * Returns the link of a tip. The link of a feature pack opens the page
 * of the pack for the given stack. When the stack is unknown, the link
 * has no stack and Plus redirects it to the default stack.
 *
 * @example
 * ```ts
 * plusTipLink({ text: '...', pack: 'passkeys' }, 'vue')
 * // https://plus.adonisjs.com/docs/feature-packs/vue/passkeys
 *
 * plusTipLink({ text: '...', pack: 'passkeys' })
 * // https://plus.adonisjs.com/docs/feature-packs/passkeys
 * ```
 */
export function plusTipLink(tip: PlusTip, stack?: string): string {
  if ('url' in tip) {
    return tip.url
  }

  return stack
    ? `https://plus.adonisjs.com/docs/feature-packs/${stack}/${tip.pack}`
    : `https://plus.adonisjs.com/docs/feature-packs/${tip.pack}`
}
