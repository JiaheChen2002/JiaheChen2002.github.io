import { getCollection } from 'astro:content'

/**
 * Ensures that a value is a positive integer.
 */
function ensurePositiveInteger(value: number, name: string) {
  if (Number.isInteger(value) && value > 0) return value
  throw new Error(
    `'${name}' must be a positive integer. Please check 'src/config.ts' for the correct configuration.`
  )
}

/**
 * Parses a tuple of boolean and number.
 */
export function parseTuple(
  tuple: boolean | [boolean, number] | undefined,
  name: string
) {
  if (!tuple || !Array.isArray(tuple) || !tuple[0]) return undefined
  return ensurePositiveInteger(tuple[1], name)
}

/**
 * Retrieves the minutes read for a post.
 */
export function getMinutesRead(
  minutesRead: number | boolean,
  computedMinutesRead: number
) {
  return minutesRead === false
    ? 0
    : typeof minutesRead === 'number' && minutesRead > 0
      ? minutesRead
      : computedMinutesRead
}

/**
 * Retrieves filtered posts from the blog collection.
 * In production, draft posts are filtered out.
 */
export async function getFilteredPosts() {
  const posts = await getCollection('blog')

  return import.meta.env.DEV
    ? posts
    : posts.filter((post) => !post.data.draft)
}

/**
 * Sorts posts by publication date, newest first.
 */
export function getSortedPosts<T extends { data: { pubDate: Date } }>(
  posts: T[]
) {
  return [...posts].sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  )
}

/**
 * Build tag relations from input shapes.
 */
export function buildTagRelations(
  input: string[][] | string[] | Record<string, string[]>
): { unique: string[]; relations: Record<string, string[]> } {
  // use Map+Set to store de-duplicated relations
  const relMap = new Map<string, Set<string>>()

  // ensure a key exists in relMap and return its Set
  const ensure = (k: string): Set<string> => {
    let set = relMap.get(k)
    if (!set) {
      set = new Set<string>()
      relMap.set(k, set)
    }
    return set
  }

  // type guard: check if an array is string[][]
  const isString2DArray = (arr: unknown[]): arr is string[][] =>
    arr.length > 0 && Array.isArray(arr[0])

  if (Array.isArray(input)) {
    if (isString2DArray(input)) {
      // string[][]: each is a post's tags
      for (const group of input) {
        const clean = Array.from(
          new Set(group.map((t) => t.trim()).filter(Boolean))
        )

        for (const a of clean) {
          const setA = ensure(a)
          for (const b of clean) {
            if (a !== b) setA.add(b)
          }
        }
      }
    } else {
      // string[] unique only
      for (const t of input) {
        ensure(String(t))
      }
    }
  } else {
    // mapping provided: each key is a tag, value is its related tags
    for (const [k, v] of Object.entries(input)) {
      const set = ensure(k)
      for (const t of v) {
        const clean = String(t).trim()
        if (clean && clean !== k) set.add(clean)
      }
    }
  }

  const unique = Array.from(relMap.keys()).sort((a, b) => a.localeCompare(b))
  const relations: Record<string, string[]> = {}
  for (const [k, set] of relMap.entries()) {
    relations[k] = Array.from(set).sort((a, b) => a.localeCompare(b))
  }

  return { unique, relations }
}
