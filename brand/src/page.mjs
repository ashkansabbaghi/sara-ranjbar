import { AUDIENCE, COLOR_ROLES, CRITERIA, FACTS, LOGO_OPTIONS, PALETTES, STEPS, STYLES, TONE } from './content.mjs'
import { EYES } from './eyes.mjs'
import { logo, logoDefs } from './logos.mjs'

const fa = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const each = (list, fn) => list.map(fn).join('\n')
const checked = (yes) => (yes ? ' checked' : '')
const tag = (text) => (text ? `<span class="tag">${text}</span>` : '')

export function renderPage({ css, js, decisions: d }) {
  const isFinal = (key) => d.final.includes(key)
  const status = (key) => {
    if (isFinal(key)) return 'قطعی شد'
    const value = d[key]
    return value ? 'انتخاب شد' : 'منتظر انتخاب'
  }

  const pick = (group, option) => `
    <label class="pick">
      <input type="radio" name="${group}" id="${group}-${option.id}" value="${option.id}"${checked(d[group] === option.id)}>
      <span class="pick-dot" aria-hidden="true"></span>
      <span>${group === 'logo' ? 'لوگو' : 'رنگ'} ${fa(option.id)}، ${option.name}</span>
    </label>`

  const logoBlock = (o) => `
  <article class="logo-option">
    <div class="logo-stage">
      <div class="on-light">${logo(o.id, 'wordmark', `لوگوی SARA، طرح ${o.name}`)}</div>
      <div class="on-dark">${logo(o.id, 'wordmark')}</div>
    </div>
    <div class="logo-side">
      <div class="logo-text">
        ${pick('logo', o)}
        ${tag(o.tag)}
        <p>${o.text}</p>
      </div>
      <ul class="uses">
        <li><span class="use avatar">${logo(o.id, 'monogram')}</span>پروفایل اینستاگرام</li>
        <li><span class="use still">${EYES.glam.replace(/e2/g, `w${o.id}`).replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true" preserveAspectRatio="xMidYMid slice"')}<i>${logo(o.id, 'monogram')}</i></span>واترمارک ویدئو</li>
        <li><span class="use card">${logo(o.id, 'wordmark')}<b>Makeup Artist</b></span>کارت ویزیت</li>
      </ul>
    </div>
  </article>`

  const paletteBlock = (o) => `
  <article class="palette-option p${o.id}">
    <label class="compact" for="palette-${o.id}">
      <span class="sr">انتخاب پالت ${o.name}</span>
      ${each(o.colors, ([name, hex], i) => `<span class="pan pan-${i}" style="--c:${hex}"><b>${name}</b><code>${hex}</code></span>`)}
    </label>
    ${pick('palette', o)}
    ${tag(o.tag)}
    <p>${o.text}</p>
  </article>`

  const scoreRow = (s, [key, label]) => `
    <fieldset class="score">
      <legend>${label}</legend>
      <div>${each([1, 2, 3, 4, 5], (n) => `<label><input type="radio" name="score-${s.id}-${key}" value="${n}"${checked(d.scores?.[s.id]?.[key] === n)}><span aria-hidden="true"></span><span class="sr">${fa(n)} از ۵</span></label>`)}</div>
    </fieldset>`

  const styleBlock = (s) => `
  <article class="style-option">
    ${EYES[s.key]}
    <h3><span lang="en" dir="ltr">${s.en}</span></h3>
    <p class="style-fa">سبک ${fa(s.id)}، ${s.fa}</p>
    <p>${s.text}</p>
    ${each(CRITERIA, (c) => scoreRow(s, c))}
  </article>`

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>دفترچه‌ی برند SARA</title>
<style>${css}</style>
<script>document.documentElement.classList.remove('no-js')</script>
</head>
<body>
<svg width="0" height="0" class="defs" aria-hidden="true"><defs>${logoDefs()}</defs></svg>

<header class="cover" id="top">
  <div class="cover-top"><span>دفترچه‌ی برند</span><span>${esc(d.updated)}</span></div>
  <h1 class="cover-logo"><span class="sr">SARA</span>
    ${each([1, 2, 3], (n) => `<span class="cover-mark m${n}">${logo(n, 'wordmark')}</span>`)}
  </h1>
  <div class="cover-end" lang="en" dir="ltr">
    <p class="role">Professional Makeup Artist</p>
    <p class="motto"><span>Enhance your beauty.</span> <span>Define your style.</span></p>
  </div>
</header>

<section class="waiting" aria-labelledby="waiting-title">
  <h2 id="waiting-title">منتظر نظر سارا</h2>
  <ul>
    <li><a href="#logo"><b>لوگو</b><span data-status="logo">${status('logo')}</span></a></li>
    <li><a href="#color"><b>رنگ</b><span data-status="palette">${status('palette')}</span></a></li>
    <li><a href="#style"><b>سبک امضادار</b><span data-status="style">${isFinal('style') ? 'قطعی شد' : 'منتظر امتیاز'}</span></a></li>
  </ul>
</section>

<main>
<section class="strategy" id="strategy">
  <div class="lead">
    <h2>استراتژی</h2>
    <p class="statement">مشتری فقط برای آرایش سراغ سارا نمی‌آید؛ او را برای تجربه‌ی حرفه‌ای، اعتماد و نتیجه‌ای متناسب با چهره‌ی خودش انتخاب می‌کند.</p>
  </div>

  <div class="split">
    <h3>شخصیت برند</h3>
    <div>
      <p class="traits"><span>لوکس</span> <span>مدرن</span> <span>ظریف</span> <span>حرفه‌ای</span></p>
      <p>حس یک برند زیبایی سطح بالا را می‌دهد، ولی آن‌قدر تجملاتی نیست که مشتری میان‌رده را دور کند.</p>
    </div>
  </div>

  <div class="split">
    <h3>جایگاه قیمتی</h3>
    <div class="price" role="img" aria-label="جایگاه قیمتی برند میان‌رده رو به بالا است">
      <b>میان‌رده رو به بالا</b>
      <div class="price-track"><span></span></div>
      <div class="price-labels"><span>اقتصادی</span><span>خیلی لوکس</span></div>
    </div>
  </div>

  <div class="split">
    <h3>مشخصات</h3>
    <dl class="facts">${each(FACTS, ([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
  </div>

  <div class="split">
    <h3>مخاطبان اصلی</h3>
    <dl class="audience">${each(AUDIENCE, ([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
  </div>

  <div class="split">
    <h3>لحن برند</h3>
    <div class="tone">
      ${each(TONE, ([rule, yes, no]) => `<div><h4>${rule}</h4><p class="yes"><b>بگوییم</b><span>${yes}</span></p><p class="no"><b>نگوییم</b><span>${no}</span></p></div>`)}
      <p class="hint">جمله‌ها نمونه‌اند و می‌توانند تغییر کنند.</p>
    </div>
  </div>
</section>

<section class="logos" id="logo">
  <div class="lead">
    <h2>لوگو</h2>
    <p>هویت اصلی، خود کلمه‌ی SARA است و در جاهای کوچک فقط حرف S می‌آید. این سه طرح اولیه‌اند؛ هر کدام انتخاب شود، نسخه‌ی نهایی از روی آن ساخته می‌شود.</p>
  </div>
  ${each(LOGO_OPTIONS, logoBlock)}
</section>

<section class="colors" id="color">
  <div class="lead">
    <h2>رنگ</h2>
    <p>روی هر پالت بزنید تا رنگ کل این صفحه عوض شود و لوگوها را هم با همان رنگ ببینید.</p>
  </div>
  <div class="palettes">${each(PALETTES, paletteBlock)}</div>

  <div class="split">
    <h3>جای هر رنگ</h3>
    <div><ul class="roles">${each(COLOR_ROLES, (r, i) => `<li><i class="chip chip-${i}"></i>${r}</li>`)}</ul>
    <p class="hint">رنگ دوم هر پالت برای متن ریز کم‌رنگ است؛ آن را فقط برای شکل‌ها و جزئیات به کار می‌بریم.</p></div>
  </div>

  <div class="split">
    <h3>فونت‌ها</h3>
    <div class="fonts">
      <div><p class="f-playfair" lang="en" dir="ltr">Define your style</p><p>فونت Playfair Display برای تیترهای انگلیسی</p></div>
      <div><p class="f-mont" lang="en" dir="ltr">Bridal, Soft Glam, Editorial</p><p>فونت Montserrat برای متن‌های انگلیسی کوتاه</p></div>
      <div><p class="f-vazir">زیبایی، متناسب با چهره‌ی شما</p><p>فونت وزیرمتن برای همه‌ی متن‌های فارسی</p></div>
    </div>
  </div>
</section>

<section class="styles" id="style">
  <div class="lead">
    <h2>سبک امضادار</h2>
    <p>سارا را از ابتدا به یک سبک محدود نمی‌کنیم. این سه سبک روی سه مدل اجرا و فیلم‌برداری می‌شوند و امتیازها سبک امضادار را نشان می‌دهند.</p>
    <p>علاقه را همین حالا امتیاز بدهید و دو مورد دیگر را بعد از اجرا.</p>
  </div>
  <div class="style-grid">${each(STYLES, styleBlock)}</div>
  <p class="verdict" data-verdict aria-live="polite" hidden></p>
</section>

<section class="path" id="path">
  <div class="lead">
    <h2>مسیر اجرا</h2>
    <p><span data-progress>${fa(d.done.length)}</span> از ${fa(STEPS.length)} مرحله انجام شده است.</p>
    <div class="bar"><span data-bar style="width:${(d.done.length / STEPS.length) * 100}%"></span></div>
  </div>
  <ol>
    ${each(STEPS, ([title, text], i) => `<li><label><input type="checkbox" name="step" value="${i + 1}"${checked(d.done.includes(i + 1))}><span class="num" aria-hidden="true">${fa(i + 1)}</span><span class="step"><b>${title}</b>${text ? `<span>${text}</span>` : ''}</span></label></li>`)}
  </ol>
</section>
</main>

<footer class="send" id="send">
  <h2>فرستادن انتخاب‌ها</h2>
  <div class="needs-js">
    <label for="note">یادداشت سارا</label>
    <textarea id="note" rows="3" placeholder="مثلاً: لوگوی ۲ را دوست دارم، ولی کمی ضخیم‌تر">${esc(d.note)}</textarea>
    <pre id="summary" tabindex="0" aria-label="متن انتخاب‌ها"></pre>
    <button type="button" id="copy">کپی انتخاب‌های من</button>
    <p class="hint" id="copy-status" role="status">متن را کپی کنید و برای اشکان بفرستید.</p>
  </div>
  <p class="no-js-only">در این نمایشگر دکمه‌ی کپی کار نمی‌کند. شماره‌ی انتخاب‌ها را در یک پیام برای اشکان بفرستید، مثلاً: «لوگو ۲، رنگ ۱، سبک ۲».</p>
  <div class="send-mark">${logo(1, 'monogram')}${logo(2, 'monogram')}${logo(3, 'monogram')}</div>
</footer>

<a class="next needs-js" id="next" href="#logo" hidden></a>

<script type="application/json" id="decisions">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>
<script type="application/json" id="names">${JSON.stringify({
    logo: Object.fromEntries(LOGO_OPTIONS.map((o) => [o.id, o.name])),
    palette: Object.fromEntries(PALETTES.map((o) => [o.id, o.name])),
    style: Object.fromEntries(STYLES.map((o) => [o.id, o.fa])),
    criteria: Object.fromEntries(CRITERIA),
  })}</script>
<script>${js}</script>
</body>
</html>
`
}

/** CSS variables per palette; plain :has() so colours switch even where scripts don't run. */
export const paletteCss = () =>
  PALETTES.map(({ id, colors }) => {
    const [ground, accent, ink, black] = colors.map(([, hex]) => hex)
    const vars = `--ground:${ground};--accent:${accent};--ink:${ink};--black:${black}`
    return `${id === 1 ? ':root' : `:root:has(#palette-${id}:checked)`}{${vars}}`
  }).join('\n')
