// Builds the single-file brand book: node brand/build.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { paletteCss, renderPage } from './src/page.mjs'

const file = (path) => new URL(path, import.meta.url)
const read = (path) => readFileSync(file(path), 'utf8')

const FONTS = [
  ['Vazirmatn', 'vazirmatn-arabic-wght-normal.woff2', '100 900'],
  ['Playfair Display', 'playfair-display-latin-wght-normal.woff2', '400 900'],
  ['Montserrat', 'montserrat-latin-wght-normal.woff2', '100 900'],
]
const fontCss = FONTS.map(([family, name, weight]) => {
  const data = readFileSync(file(`src/fonts/${name}`)).toString('base64')
  return `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${data}) format("woff2")}`
}).join('\n')

const html = renderPage({
  css: `${fontCss}\n${paletteCss()}\n${read('src/style.css')}`,
  js: read('src/app.js'),
  decisions: JSON.parse(read('decisions.json')),
})
writeFileSync(file('sara-brand.html'), html)
console.log(`brand/sara-brand.html ${(html.length / 1024).toFixed(0)} KB`)
