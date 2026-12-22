;(() => {
  const read = (id) => JSON.parse(document.getElementById(id).textContent)
  const base = read('decisions')
  const names = read('names')
  const KEY = 'sara-brand'
  const $ = (s) => document.querySelector(s)
  const $$ = (s) => [...document.querySelectorAll(s)]
  const fa = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])

  // Choices saved on this device win until a newer version of the file arrives.
  let state = { ...base }
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (saved?.version === base.version) state = { ...base, ...saved, final: base.final }
  } catch {}
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {}
  }

  const note = $('#note')
  const scoreOf = (style) => state.scores[style] || {}
  const total = (style) => Object.values(scoreOf(style)).reduce((a, b) => a + b, 0)

  function restore() {
    for (const group of ['logo', 'palette'])
      $$(`input[name=${group}]`).forEach((i) => (i.checked = Number(i.value) === state[group]))
    $$('input[name^=score-]').forEach((i) => {
      const [, style, key] = i.name.split('-')
      i.checked = scoreOf(style)[key] === Number(i.value)
    })
    $$('input[name=step]').forEach((i) => (i.checked = state.done.includes(Number(i.value))))
    note.value = state.note
  }

  const styles = Object.keys(names.style)
  const interestDone = () => styles.every((s) => scoreOf(s).interest)

  function summary() {
    const choice = (group, label) =>
      `${label}: ${state[group] ? `شماره‌ی ${fa(state[group])} (${names[group][state[group]]})` : 'هنوز انتخاب نشده'}`
    const lines = ['انتخاب‌های برند SARA', choice('logo', 'لوگو'), choice('palette', 'رنگ')]
    for (const s of styles) {
      const parts = Object.entries(names.criteria)
        .filter(([key]) => scoreOf(s)[key])
        .map(([key, label]) => `${label} ${fa(scoreOf(s)[key])} از ۵`)
      lines.push(`سبک ${fa(s)} (${names.style[s]}): ${parts.join('، ') || 'بدون امتیاز'}`)
    }
    if (state.done.length) lines.push(`مرحله‌های انجام‌شده: ${state.done.map(fa).join('، ')}`)
    if (state.note.trim()) lines.push(`یادداشت: ${state.note.trim()}`)
    return lines.join('\n')
  }

  function verdict() {
    const el = $('[data-verdict]')
    const ranked = styles.map((s) => [s, total(s)]).sort((a, b) => b[1] - a[1])
    const complete = styles.every((s) => Object.keys(scoreOf(s)).length === Object.keys(names.criteria).length)
    el.hidden = !interestDone()
    if (el.hidden) return
    const tie = ranked[0][1] === ranked[1][1]
    if (tie) el.textContent = 'فعلاً دو سبک امتیاز برابر دارند.'
    else if (complete) el.textContent = `سبک امضادار پیشنهادی: ${names.style[ranked[0][0]]}، با ${fa(ranked[0][1])} امتیاز از ۱۵.`
    else el.textContent = `فعلاً ${names.style[ranked[0][0]]} جلوتر است. نتیجه بعد از اجرای سه سبک معلوم می‌شود.`
  }

  function render() {
    const setStatus = (key, open, text) => {
      const el = $(`[data-status=${key}]`)
      const final = state.final.includes(key)
      el.textContent = final ? 'قطعی شد' : open ? (key === 'style' ? 'منتظر امتیاز' : 'منتظر انتخاب') : text
      el.closest('li').classList.toggle('done', final || !open)
      return open && !final
    }
    const open = [
      setStatus('logo', !state.logo, `لوگو ${fa(state.logo)}، ${names.logo[state.logo]}`) && ['logo', 'لوگو'],
      setStatus('palette', !state.palette, `رنگ ${fa(state.palette)}، ${names.palette[state.palette]}`) && ['color', 'رنگ'],
      setStatus('style', !interestDone(), 'علاقه ثبت شد') && ['style', 'سبک'],
    ].filter(Boolean)

    const next = $('#next')
    next.href = open.length ? `#${open[0][0]}` : '#send'
    next.textContent = open.length ? `${fa(open.length)} انتخاب مانده، بعدی: ${open[0][1]}` : 'همه انتخاب شد، فرستادن'

    const steps = $$('input[name=step]').length
    $('[data-progress]').textContent = fa(state.done.length)
    $('[data-bar]').style.width = `${(state.done.length / steps) * 100}%`
    $('#summary').textContent = summary()
    verdict()
  }

  function set(input, value) {
    if (input.name === 'logo' || input.name === 'palette') state[input.name] = value
    else {
      const [, style, key] = input.name.split('-')
      const scores = { ...scoreOf(style) }
      if (value) scores[key] = value
      else delete scores[key]
      state.scores = { ...state.scores, [style]: scores }
    }
  }
  const current = (input) => {
    if (input.name === 'logo' || input.name === 'palette') return state[input.name]
    const [, style, key] = input.name.split('-')
    return scoreOf(style)[key]
  }

  document.addEventListener('click', (e) => {
    const input = e.target
    if (!(input instanceof HTMLInputElement) || input.type !== 'radio') return
    // A second tap on the same option clears it.
    const again = current(input) === Number(input.value)
    if (again) input.checked = false
    set(input, again ? null : Number(input.value))
    save()
    render()
  })
  document.addEventListener('change', (e) => {
    if (e.target.name !== 'step') return
    state.done = $$('input[name=step]:checked').map((i) => Number(i.value))
    save()
    render()
  })
  note.addEventListener('input', () => {
    state.note = note.value
    save()
    render()
  })

  $('#copy').addEventListener('click', async () => {
    const pre = $('#summary')
    let ok = false
    try {
      await navigator.clipboard.writeText(pre.textContent)
      ok = true
    } catch {
      const range = document.createRange()
      range.selectNodeContents(pre)
      const selection = getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      ok = document.execCommand('copy')
    }
    $('#copy-status').textContent = ok
      ? 'کپی شد. حالا آن را برای اشکان بفرستید.'
      : 'کپی نشد. متن بالا انتخاب شده است؛ انگشتتان را روی آن نگه دارید و کپی را بزنید.'
  })

  // The shortcut shows between the cover and the last section.
  const hideNear = new Set()
  const watcher = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) hideNear[isIntersecting ? 'add' : 'delete'](target)
    $('#next').hidden = hideNear.size > 0
  })
  ;['.cover', '.waiting', '.send'].forEach((s) => watcher.observe($(s)))

  restore()
  render()
})()
