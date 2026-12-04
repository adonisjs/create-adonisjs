/*
 * create-adonisjs
 *
 * (c) AdonisJS
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

/**
 * List of first party templates available for creating new AdonisJS projects.
 * Each template represents a different project starter kit with its own configuration
 * and dependencies. The "stack" of a template selects the pages of the AdonisJS Plus
 * feature packs that the tips link to.
 *
 * @example
 * ```ts
 * const hyperMediaTemplate = templates.find(t => t.alias === 'hypermedia')
 * console.log(hyperMediaTemplate.source)
 * // Output: 'github:adonisjs/starter-kits/hypermedia'
 * ```
 */
export const templates = [
  {
    name: 'Hypermedia app',
    alias: 'hypermedia',
    hint: 'A full-stack app using server-side templates',
    source: 'github:adonisjs/starter-kits/hypermedia',
    stack: 'hypermedia',
  },
  {
    name: 'React app (using Inertia)',
    alias: 'react',
    hint: 'A full-stack React app with end-to-end type safety',
    source: 'github:adonisjs/starter-kits/inertia-react',
    stack: 'react',
  },
  {
    name: 'Vue app (using Inertia)',
    alias: 'vue',
    hint: 'A full-stack Vue app with end-to-end type safety',
    source: 'github:adonisjs/starter-kits/inertia-vue',
    stack: 'vue',
  },
  {
    name: 'API',
    alias: 'api',
    hint: 'A type-safe REST API with session and access token auth',
    source: 'github:adonisjs/starter-kits/api',
    stack: 'api',
  },
  {
    name: 'API (monorepo)',
    alias: 'api-monorepo',
    hint: 'A monorepo setup with a type-safe REST API',
    source: 'github:adonisjs/starter-kits/api-monorepo',
    stack: 'api',
  },
]
