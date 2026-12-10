// Translatable copy of a site config, as a flat map of "path" → text.
// Used by build.mjs to apply translations, and by `node concepts-src/strings.mjs <slug>` to list what a translation needs.
import { pathToFileURL, fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const ROOT_SKIP = new Set(['slug', 'code', 'name', 'word', 'url', 'fbCoord'])
const SKIP = new Set(['bg', 'fontFiles', 'fontCredit', 'theme', 'themeDark', 'css', 'pos', 'icon', 'id',
  'hero', 'layout', 'featuresStyle', 'flowStyle', 'count', 'prefix', 'accent', 'light', 'heroTilt', 'pinZoom', 'overlap', 'heroView', 'grain',
  'truckIcon', 'stack', 'who', 'x', 'y', 's', 'v', 'avatar', 'phone'])

export function strings(c) {
  const out = {}
  const walk = (v, path) => {
    if (typeof v === 'string') { out[path] = v; return }
    if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${path}.${i}`))
    if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!(path === '' && ROOT_SKIP.has(k)) && !SKIP.has(k) || (k === 's' && typeof x === 'string' && x.length > 3 && !/^[\d.]+$/.test(x))) walk(x, path ? `${path}.${k}` : k)
  }
  walk(c, '')
  return out
}

// Returns a copy of c with each "path" in map replaced. Unknown paths throw, so a typo is caught at build time.
export function applyStrings(c, map, label) {
  const copy = structuredClone(c)
  const known = strings(c)
  for (const [path, text] of Object.entries(map)) {
    if (!(path in known)) throw new Error(`${label}: unknown path ${path}`)
    const keys = path.split('.')
    let o = copy
    for (const k of keys.slice(0, -1)) o = o[k]
    o[keys.at(-1)] = text
  }
  return copy
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = dirname(fileURLToPath(import.meta.url))
  const c = (await import(pathToFileURL(join(root, 'sites', `${process.argv[2]}.mjs`)).href)).default
  for (const [k, v] of Object.entries(strings(c))) console.log(`${k}\t${v}`)
}
