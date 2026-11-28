import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { decode } from 'html-entities'
import satori from 'satori'
import sharp from 'sharp'

import { ogImageMarkup } from '~/utils/og-image/template/markup'

import type { html } from 'satori-html'
import type { BgType } from '~/types'

const OG_FONT_PATH = join(process.cwd(), 'public', 'fonts', 'inter-400.ttf')

let ogFontDataPromise: Promise<ArrayBuffer> | undefined

/**
 * Recursively unescapes HTML entities in a given virtual DOM node's children.
 *
 * Fix accidental HTML entity escaping in 'satori-html'.
 * @see https://github.com/natemoo-re/satori-html/issues/20#issuecomment-1999332693
 */
function unescapeHTML(node: ReturnType<typeof html>) {
  const children = node?.props?.children
  if (!children) {
    return
  } else if (Array.isArray(children)) {
    for (const n of children) {
      unescapeHTML(n)
    }
  } else if (typeof children === 'object') {
    unescapeHTML(children)
  } else if (typeof children === 'string') {
    node.props.children = decode(children)
  }
}

/**
 * Loads the bundled Satori-compatible TTF font (self-hosted, no network needed).
 */
async function getSatoriFontData() {
  ogFontDataPromise ??= readFile(OG_FONT_PATH).then((buffer) => {
    const arrayBuffer = new ArrayBuffer(buffer.byteLength)
    new Uint8Array(arrayBuffer).set(buffer)
    return arrayBuffer
  })

  return ogFontDataPromise
}

/**
 * Generates an Open Graph image as a PNG buffer.
 */
export async function generateOgImageBuffer(
  authorOrBrand: string,
  title: string,
  bgType: BgType,
  _requestUrl: URL
) {
  const node = ogImageMarkup(authorOrBrand, title, bgType)
  unescapeHTML(node)

  const satoriFontData = await getSatoriFontData()

  const svg = await satori(node, {
    // debug: true,
    width: 1200,
    height: 630,
    fonts: [
      {
        name: 'Inter',
        weight: 400,
        style: 'normal',
        data: satoriFontData,
      },
    ],
  })

  return await sharp(Buffer.from(svg))
    .png({
      compressionLevel: 9,
      quality: 100,
    })
    .toBuffer()
}
