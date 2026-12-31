<script setup lang="ts">
import {
  dayLabel, fa, inYear, kinds, monthLength, months, monthStart, normalizePhone,
  persianDate, tehranToday, type Occasion,
} from '~/utils/occasions'

const repo = useContentRepo()
const { busy, run, status } = useStudioTask()
const items = ref<Occasion[]>([])
const sha = ref('')
const loaded = ref(false)
const today = ref(tehranToday())
const selected = ref(today.value)
const current = computed(() => persianDate(selected.value))
const first = computed(() => monthStart(current.value.y, current.value.m))
const length = computed(() => monthLength(current.value.y, current.value.m))
const mode = ref<'day' | 'month' | 'due' | 'all'>('month')
const search = ref('')
const views = { month: 'این ماه', day: 'روز انتخابی', due: 'وقت یادآوری', all: 'همه' }
let timer: ReturnType<typeof setInterval>
onMounted(() => {
  refresh()
  timer = setInterval(() => { today.value = tehranToday() }, 60000)
})
onUnmounted(() => clearInterval(timer))

async function refresh() {
  const ok = await run(async () => {
    const data = await repo.readCalendar()
    items.value = data.items
    sha.value = data.sha
    loaded.value = true
  }, '')
  if (ok) status.value = null
}

function navigate(day: number, view: 'month' | 'day') {
  selected.value = view === 'month' ? day - persianDate(day).d + 1 : day
  mode.value = view
  search.value = ''
}

function occurrences(year: number) {
  return items.value.flatMap(item => {
    const day = inYear(item, year)
    return day === undefined ? [] : [{ day, item }]
  }).sort((a, b) => a.day - b.day)
}

const monthly = computed(() => occurrences(current.value.y)
  .filter(row => row.day >= first.value && row.day < first.value + length.value))
const markers = computed(() => {
  const map = new Map<number, Set<Occasion['kind']>>()
  for (const { day, item } of monthly.value) {
    if (!map.has(day)) map.set(day, new Set())
    map.get(day)!.add(item.kind)
  }
  return map
})
const due = computed(() => {
  const year = persianDate(today.value).y
  return [...occurrences(year), ...occurrences(year + 1)]
    .filter(({ item, day }) => day >= today.value && day <= today.value + item.lead && !item.sent.includes(day))
})
const rows = computed(() => {
  const data = mode.value === 'all' ? items.value.map(item => {
    const year = persianDate(today.value).y
    const day = inYear(item, year) ?? item.date
    return { item, day: day < today.value ? inYear(item, year + 1) ?? day : day }
  }).sort((a,b) => a.day - b.day)
    : mode.value === 'due' ? due.value : mode.value === 'month' ? monthly.value
      : monthly.value.filter(row => row.day === selected.value)
  const q = search.value.trim()
  return data.filter(({ item }) => [item.name, item.kind, item.title, item.note].some(s => s.includes(q))
    || (!!normalizePhone(q) && item.phone.includes(normalizePhone(q))))
})

const dialog = ref<HTMLDialogElement>()
const draft = ref<Occasion>()
const date = ref(current.value)
const error = ref('')
const years = computed(() => Array.from({ length: 131 }, (_, i) => persianDate(today.value).y + 10 - i))
const days = computed(() => monthLength(date.value.y, date.value.m))
watch(days, max => { date.value.d = Math.min(max, date.value.d) })

function edit(item?: Occasion) {
  draft.value = item ? { ...item } : {
    id: '', name: '', phone: '', kind: 'تولد', title: '', note: '',
    date: selected.value, annual: true, lead: 3, sent: [],
  }
  date.value = persianDate(draft.value.date)
  error.value = ''
  dialog.value?.showModal()
}

async function persist(next: Occasion[]) {
  return run(async () => {
    sha.value = await repo.saveCalendar(next, sha.value)
    items.value = next
  }, 'تغییرات تقویم ذخیره شد.')
}

async function save() {
  const item = draft.value!
  const phone = normalizePhone(item.phone)
  if (item.phone && !/^[1-9]\d{7,14}$/.test(phone)) {
    error.value = 'شماره موبایل را با ۰۹ یا کد کشور وارد کنید.'
    return
  }
  const { y, m, d } = date.value
  const day = monthStart(y, m) + d - 1
  const next = {
    ...item, title: item.kind === 'سایر' ? item.title : '', phone, date: day, id: item.id || crypto.randomUUID(),
    sent: day === item.date ? item.sent : [],
  }
  if (await persist([...items.value.filter(e => e.id !== item.id), next])) {
    dialog.value?.close()
    const year = Math.max(y, current.value.y)
    navigate(inYear(next, year) ?? day, 'day')
  } else error.value = status.value?.text || 'ذخیره انجام نشد.'
}

function remove(item: Occasion) {
  if (confirm('مناسبت «' + item.name + '» و همهٔ تکرارهای آن حذف شود؟'))
    persist(items.value.filter(e => e.id !== item.id))
}

function toggle(item: Occasion, day: number) {
  const sent = item.sent.includes(day) ? item.sent.filter(n => n !== day) : [...item.sent, day]
  persist(items.value.map(e => e.id === item.id ? { ...item, sent } : e))
}

function whatsapp(item: Occasion, day: number) {
  const message = 'سلام ' + item.name + ' عزیز 🌷\n' +
    'یادآوری دوستانه برای ' + (item.title || item.kind) + ' در تاریخ ' + dayLabel(day) +
    ' از طرف سارا رنجبر. برای هماهنگی در خدمتم.'
  return 'https://wa.me/' + item.phone + '?text=' + encodeURIComponent(message)
}
</script>

<template>
  <section class="calendar">
    <div class="banner">
      <svg viewBox="0 0 170 150" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1.2">
          <circle cx="65" cy="82" r="60" opacity=".45"/>
          <path d="M5 156Q77 122 95 59M51 127Q63 106 40 77Q33 112 51 127ZM69 107Q85 79 135 88Q103 111 69 107ZM80 88Q78 64 58 47Q54 72 80 88ZM28 143Q59 113 99 129Q66 145 28 143Z"/>
          <path d="M95 60Q77 42 100 8Q111 46 95 60Q134 70 152 33Q114 31 95 60ZM95 60Q97 22 133 12Q131 41 95 60Z"/>
          <path d="M23 27v18m-9-9h18m101 76v12m-6-6h12"/>
        </g>
      </svg>
      <p>امروز، {{ dayLabel(today) }}</p>
      <h1>تقویم مشتریان ویژه</h1>
      <button :disabled="!loaded || busy" @click="edit()">＋ ثبت مناسبت</button>
    </div>

    <div v-if="!loaded" class="p-6 text-center">
      <button :disabled="busy" @click="refresh">{{ busy ? 'در حال دریافت تقویم…' : 'تلاش دوباره' }}</button>
    </div>
    <template v-else>
      <div class="paper">
        <div class="flex items-center gap-2">
          <button class="arrow" aria-label="ماه قبل" @click="navigate(first - 1, 'month')">‹</button>
          <h2 class="min-w-24 text-center font-semibold">{{ months[current.m - 1] }} {{ fa(current.y) }}</h2>
          <button class="arrow" aria-label="ماه بعد" @click="navigate(first + length, 'month')">›</button>
          <button class="pill-btn ms-auto" @click="navigate(today, 'day')">امروز</button>
        </div>
        <div class="grid grid-cols-7 gap-y-1 text-center">
          <span v-for="name in ['ش','ی','د','س','چ','پ','ج']" :key="name" class="py-3 text-xs text-ink-muted">{{ name }}</span>
          <span v-for="i in (first + 5) % 7" :key="'blank'+i"/>
          <button v-for="n in length" :key="n" class="day"
            :class="{ today: first+n-1 === today, friday: (first+n+4)%7 === 6 }"
            :aria-label="dayLabel(first+n-1)" :aria-pressed="selected === first+n-1"
            @click="navigate(first+n-1, 'day')">
            {{ fa(n) }}
            <span class="flex h-1.5 justify-center gap-0.5">
              <i v-for="kind in markers.get(first+n-1)" :key="kind" :data-kind="kind"/>
            </span>
          </button>
        </div>
        <div class="mt-3 flex justify-evenly border-t border-sand pt-4 text-xs text-ink-muted">
          <span v-for="kind in kinds" :key="kind"><i :data-kind="kind"/> {{ kind }}</span>
        </div>
      </div>

      <div class="my-4 flex flex-wrap items-center gap-1">
        <button v-for="(label, key) in views" :key="key" class="pill-btn"
          :aria-pressed="mode === key" @click="mode = key; search = ''">
          {{ key === 'day' ? fa(current.d) + ' ' + months[current.m-1] : label }}
          <b v-if="key === 'due'">{{ fa(due.length) }}</b>
        </button>
      </div>
      <div class="flex items-center gap-3">
        <input v-model="search" type="search" placeholder="جست‌وجو در فهرست با نام یا شماره" aria-label="جست‌وجو در فهرست">
        <button class="shrink-0 text-accent" :disabled="busy" @click="refresh">تازه‌سازی</button>
      </div>
      <p v-if="!rows.length" class="paper text-center text-ink-muted">
        {{ search ? 'نتیجه‌ای پیدا نشد.' : mode === 'due' ? 'فعلاً یادآوری‌ای در انتظار نیست.' : 'هنوز مناسبتی برای این بازه ثبت نشده.' }}
      </p>
      <article v-for="{ item, day } in rows" :key="item.id" class="paper">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="font-semibold"><i :data-kind="item.kind"/> {{ item.name }} · {{ item.title || item.kind }}</h3>
          <span class="text-accent">{{ dayLabel(day) }}</span>
        </div>
        <p class="my-2 text-xs leading-6 text-ink-muted">
          <bdi dir="ltr">{{ item.phone ? '+' + item.phone : '' }}</bdi>
          {{ item.annual ? ' · هر سال' : '' }} · یادآوری {{ item.lead ? fa(item.lead) + ' روز قبل' : 'همان روز' }}
        </p>
        <p class="mb-3 whitespace-pre-line">{{ item.note }}</p>
        <div class="flex flex-wrap items-center gap-3 text-xs">
          <a v-if="item.phone" :href="whatsapp(item, day)" target="_blank" rel="noreferrer" class="pill-btn text-emerald-800">باز کردن واتساپ</a>
          <button :disabled="busy" :aria-pressed="item.sent.includes(day)" class="pill-btn" @click="toggle(item, day)">
            {{ item.sent.includes(day) ? '✓ ارسال شد' : 'ثبت ارسال' }}
          </button>
          <button class="ms-auto" :disabled="busy" @click="edit(item)">ویرایش</button>
          <button class="text-accent" :disabled="busy" @click="remove(item)">حذف</button>
        </div>
      </article>
      <p class="mt-4 text-xs leading-6 text-ink-muted">یادآوری‌ها در پنل نمایش داده می‌شوند. بعد از ارسال پیام در واتساپ، «ثبت ارسال» را بزنید.</p>
    </template>

    <dialog ref="dialog" @cancel="busy && $event.preventDefault()">
      <form v-if="draft" class="space-y-4" @submit.prevent="save">
        <h2 class="text-lg font-semibold">{{ draft.id ? 'ویرایش مناسبت' : 'ثبت مناسبت' }}</h2>
        <label>نام مشتری<input v-model.trim="draft.name" maxlength="80" required></label>
        <label>موبایل واتساپ (اختیاری)<input v-model.trim="draft.phone" dir="ltr" type="tel" placeholder="0912…" maxlength="24"></label>
        <div class="grid grid-cols-2 gap-3">
          <label>مناسبت<select v-model="draft.kind" @change="draft.annual = ['تولد','سالگرد'].includes(draft.kind)">
            <option v-for="kind in kinds" :key="kind">{{ kind }}</option>
          </select></label>
          <label>یادآوری<select v-model="draft.lead">
            <option v-for="n in [0,1,3,7,14,30]" :key="n" :value="n">{{ n ? fa(n)+' روز قبل' : 'همان روز' }}</option>
          </select></label>
        </div>
        <label v-if="draft.kind === 'سایر'">عنوان مراسم<input v-model.trim="draft.title" maxlength="60" required></label>
        <fieldset class="flex gap-2"><legend>تاریخ شمسی</legend>
          <select v-model="date.d" aria-label="روز"><option v-for="n in days" :key="n" :value="n">{{ fa(n) }}</option></select>
          <select v-model="date.m" aria-label="ماه"><option v-for="(m,i) in months" :key="m" :value="i+1">{{ m }}</option></select>
          <select v-model="date.y" aria-label="سال"><option v-for="y in years" :key="y" :value="y">{{ fa(y) }}</option></select>
        </fieldset>
        <label><input v-model="draft.annual" type="checkbox"> تکرار سالانه</label>
        <label>یادداشت خصوصی<textarea v-model.trim="draft.note" maxlength="500" rows="2"/></label>
        <p v-if="error" role="alert" class="text-accent">{{ error }}</p>
        <div class="flex gap-3">
          <button class="pill-btn" aria-pressed="true" :disabled="busy || !draft.name || (draft.kind === 'سایر' && !draft.title)">{{ busy ? 'در حال ثبت…' : 'ذخیره مناسبت' }}</button>
          <button type="button" :disabled="busy" @click="dialog?.close()">انصراف</button>
        </div>
      </form>
    </dialog>
  </section>
</template>

<style scoped>
.calendar { font-size: .9rem; overflow-wrap: anywhere; }
.banner {
  position: relative; overflow: hidden; border-radius: 1.6rem; padding: 1.5rem;
  background: linear-gradient(115deg,#984c58,#692638 67%,#52212d); color: var(--color-cream);
}
.banner svg { position:absolute; left: 0; bottom: -5%; height: 106%; max-width: 39%; color: #efc6ae; pointer-events:none; }
.banner p { color: #f3d9ce; font-size: .8rem; }
.banner h1 { font-size: clamp(1.2rem,4vw,1.65rem); margin: .25rem 0 1rem; font-weight: 600; }
.banner button { background: var(--color-cream); border-radius: 2rem; color: var(--color-accent); padding: .55rem 1rem; }
.paper { border: 1px solid var(--color-sand); background: white; padding: 1rem; margin-top: .8rem; border-radius: 1.5rem; box-shadow: 0 5px 20px #50251e06; }
.arrow { border-radius: 50%; width: 2rem; height: 2rem; background: var(--color-sand); font: 1.5rem Arial; }
.day { width: min(100%, 3rem); height: 2.85rem; margin: auto; border-radius: .9rem; transition: background .2s; }
.day:hover { background: var(--color-sand); }
.today { box-shadow: inset 0 0 0 1px var(--color-accent); }
.friday { color: var(--color-accent); }
.pill-btn { border-radius: 2rem; border: 1px solid var(--color-stone-soft); padding: .5rem .7rem; font-size: .8rem; }
[aria-pressed=true] { color: white; background: var(--color-accent); border-color: transparent; }
i { display: inline-block; vertical-align: middle; width: .45rem; height: .45rem; border-radius: 50%; background: #8272ae; }
i[data-kind="عروسی"] { background: #d29a43; }
i[data-kind="تولد"] { background: #e67591; }
i[data-kind="سالگرد"] { background: #55978d; }
dialog { width: min(93%, 27rem); max-height: 90dvh; margin: auto; border-radius: 1.5rem; background: var(--color-cream); padding: 1.3rem; color: inherit; }
dialog::backdrop { background: #321f216e; backdrop-filter: blur(4px); }
label { display: block; }
input:not([type=checkbox]), select, textarea {
  display:block; min-width: 0; width: 100%; margin-top: .25rem; border: 1px solid var(--color-stone-soft);
  padding: .6rem; background: white; border-radius: .8rem;
}
input[type=checkbox] { accent-color: var(--color-accent); }
button:disabled { opacity: .6; }
@media(max-width: 440px) {
  .paper { padding: .85rem .55rem; }
  .pill-btn { padding: .55rem .48rem; font-size: .75rem; }
  .banner { padding: 1.2rem; }
}
</style>
