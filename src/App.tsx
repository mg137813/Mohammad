import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const asset = (name: string) => `${import.meta.env.BASE_URL}delbar/${name}`
const money = (value: number) => `${value.toLocaleString('fa-IR')} تومان`
const whatsapp = 'https://wa.me/989380184440'
const instagram = 'https://www.instagram.com/Delbar.mezon/'
const address = 'ورامین، میدان امام خمینی، پاساژ خورشید، طبقه منفی 1، پلاک 8'

const categories = [
  { id: 'new', label: 'جدیدترین‌ها', image: 1, sub: [] },
  { id: 'pants', label: 'شلوار', image: 4, sub: ['شلوار جین', 'شلوار پارچه‌ای', 'سایر شلوارها'] },
  { id: 'tops', label: 'بالاتنه', image: 2, sub: ['شومیز و بلوز', 'تاپ و کراپ', 'تیشرت', 'بادی', 'بافت', 'هودی و دورس'] },
  { id: 'outerwear', label: 'کت و لباس رویی', image: 3, sub: ['کت و بلیزر', 'کاپشن', 'پالتو', 'بارونی و ترنچ کت', 'جلیقه و وست', 'مانتو'] },
  { id: 'accessories', label: 'اکسسوری', image: 5, sub: ['بدلیجات', 'کمربند', 'جوراب'] },
  { id: 'perfume', label: 'عطر', image: 6, sub: ['عطر زنانه', 'عطر مردانه', 'عطر یونیسکس'] },
  { id: 'scarves', label: 'شال', image: 7, sub: ['شال مجلسی', 'شال نخی', 'شال زمستانی', 'مینی اسکارف'] },
]
const products = [
  { id: 1, name: 'بلیزر کلاسیک شن', price: 3290000, regular: 3890000, cat: 'outerwear', sub: 0, color: 'بژ شنی', sized: true },
  { id: 2, name: 'شومیز ساتن فندقی', price: 1890000, cat: 'tops', sub: 0, color: 'فندقی', sized: true },
  { id: 3, name: 'ترنچ‌کت زیتونی', price: 4590000, cat: 'outerwear', sub: 3, color: 'زیتونی', sized: true },
  { id: 4, name: 'شلوار جین واید زغالی', price: 2250000, cat: 'pants', sub: 0, color: 'زغالی', sized: true },
  { id: 5, name: 'گوشواره طلایی پیچ', price: 650000, regular: 780000, cat: 'accessories', sub: 0, color: 'طلایی', sized: false },
  { id: 6, name: 'ادوپرفیوم کهربا', price: 2750000, cat: 'perfume', sub: 2, color: 'کهربایی', sized: false },
  { id: 7, name: 'شال ساتن قهوه‌ای', price: 980000, cat: 'scarves', sub: 0, color: 'قهوه‌ای', sized: false },
  { id: 8, name: 'بافت یقه‌گرد استخوانی', price: 1980000, cat: 'tops', sub: 4, color: 'استخوانی', sized: true },
]
type Product = typeof products[number]
type BagLine = { id: number; size: string; count: number }
const arrivals = products.slice(0, 4)
const offers = products.filter(product => product.regular)
const favorites = [products[6], products[7], products[4], products[2]]
const tickerWords = ['FORM & FEELING', 'برش‌های ماندگار', 'THE DELBAR ISSUE', 'بافت، حرکت، احساس']
const sizes = ['۳۶', '۳۸', '۴۰', '۴۲']
const paths = {
  bag: <><path d="M4 8h16l1 13H3L4 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></>,
  user: <><circle cx="12" cy="7" r="3.5"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
  heart: <path d="M12 20.5 4.7 13C.2 8.5 6.8 2.2 12 7.4c5.2-5.2 11.8 1.1 7.3 5.6L12 20.5Z"/>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  shop: <><path d="M3 10h18l-2-6H5l-2 6Zm2 0v10h14V10M9 20v-5h6v5"/></>,
  close: <path d="m5 5 14 14M19 5 5 19"/>,
  left: <path d="M20 12H4m6-6-6 6 6 6"/>,
  down: <path d="M12 3v17m-6-6 6 6 6-6"/>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  insta: <><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
  diagonal: <path d="M6 18 18 6M8 6h10v10"/>,
  pause: <path d="M9 5v14m6-14v14"/>,
  play: <path d="m8 5 11 7-11 7V5Z"/>,
}
function Icon({ name, filled = false }: { name: keyof typeof paths; filled?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function Photo({ name, mobile, alt, className = '', eager = false }: { name: string; mobile?: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`grid place-items-center bg-beige p-3 text-center text-sm text-taupe ${className}`}>{alt || 'مزون دلبر'}</div>
  return <picture className={`block overflow-hidden bg-beige ${className}`}>
    {mobile && <source media="(max-width: 767px)" srcSet={asset(`${mobile}.webp`)} />}
    <img src={asset(`${name}.webp`)} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} onError={() => setFailed(true)} className="h-full w-full object-cover" />
  </picture>
}
function Logo({ light = false, className = '' }: { light?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false)
  return <span className={`flex flex-col items-center gap-2 ${className}`}>
    {failed ? <span className="text-xl">مزون دلبر</span> : <img className="h-auto w-full" src={asset(`logo-${light ? 'ivory' : 'taupe'}.png`)} alt="مزون دلبر" onError={() => setFailed(true)} />}
    <span dir="ltr" lang="en" className="whitespace-nowrap font-serif text-xs font-semibold tracking-[.24em]">DELBAR MEZON</span>
  </span>
}
const square = 'inline-flex min-h-11 min-w-11 items-center justify-center transition-colors hover:bg-beige/60'
const textLink = 'inline-flex min-h-11 items-center gap-4 border-b border-current pb-0.5 text-sm font-medium transition-[gap] hover:gap-6'
const solid = 'inline-flex min-h-12 items-center justify-center gap-4 border border-taupe bg-taupe px-6 text-sm font-medium text-ivory transition-colors hover:bg-ivory hover:text-taupe'
const wrap = 'mx-auto w-[min(90%,1400px)]'
const issueLabel = 'text-xs font-semibold tracking-[.23em]'

function Price({ product }: { product: Product }) {
  return <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
    <span>{product.regular && <span className="sr-only">قیمت ویژه: </span>}{money(product.price)}</span>
    {product.regular && <span><span className="sr-only">قیمت پیشین: </span><del>{money(product.regular)}</del></span>}
  </span>
}

function Marquee() {
  const [paused, setPaused] = useState(false)
  return <div className="flex border-y border-taupe/30 bg-beige text-taupe">
    <button type="button" aria-label={paused ? 'پخش نوار متحرک' : 'توقف نوار متحرک'} aria-pressed={paused} onClick={() => setPaused(value => !value)} className={`${square} shrink-0 border-e border-taupe/30 px-2 motion-reduce:hidden`}><Icon name={paused ? 'play' : 'pause'} /></button>
    <p className="sr-only">برش‌های ماندگار؛ بافت، حرکت، احساس</p>
    <div dir="ltr" className="group min-w-0 flex-1 overflow-hidden">
      <div aria-hidden="true" className="flex w-max animate-ticker group-hover:[animation-play-state:paused] motion-reduce:animate-none" style={paused ? { animationPlayState: 'paused' } : undefined}>
        {[0, 1].map(copy => <div className="flex items-center whitespace-nowrap" key={copy}>{[...tickerWords, ...tickerWords].map((word, i) => <span className="flex items-center gap-6 px-4 py-3.5 font-medium sm:gap-9 sm:px-6" key={i}><span className={i % 2 === 0 ? 'font-display text-xl tracking-[.09em] sm:text-2xl' : 'text-sm'}>{word}</span><span className="text-base text-taupe">✦</span></span>)}</div>)}
      </div>
    </div>
  </div>
}

function Drawer({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    const original = document.body.style.overflow
    const previous = document.activeElement
    dialog?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = original
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus()
    }
  }, [])
  return <dialog ref={ref} aria-label={title} dir="rtl" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }} className="fixed inset-y-0 start-0 end-auto m-0 max-h-none h-dvh w-[min(100%,540px)] max-w-none bg-ivory text-taupe shadow-2xl backdrop:bg-shadow/65">
    <div className="flex min-h-full flex-col">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-taupe/25 bg-ivory px-5 py-2 sm:px-8">
        <h2 className="text-lg font-medium">{title}</h2>
        <button type="button" aria-label="بستن" className={square} onClick={onClose}><Icon name="close" /></button>
      </div>
      {children}
    </div>
  </dialog>
}

function currentRoute() {
  const [view = '', category = 'all', sub = ''] = window.location.hash.slice(1).split('/')
  return { view, category, sub: /^\d+$/.test(sub) ? Number(sub) : -1 }
}

export default function App() {
  const [entered, setEntered] = useState(() => Boolean(window.location.hash) || sessionStorage.getItem('delbar-issue-entered') === 'yes')
  const [leaving, setLeaving] = useState(false)
  const [route, setRoute] = useState(currentRoute)
  const [mega, setMega] = useState('')
  const [panel, setPanel] = useState<'menu' | 'bag' | 'wishlist' | 'account' | 'product' | null>(null)
  const [menuCat, setMenuCat] = useState('outerwear')
  const [wishlist, setWishlist] = useState<number[]>([])
  const [bag, setBag] = useState<BagLine[]>([])
  const [selected, setSelected] = useState<Product>(products[0])
  const [size, setSize] = useState('')
  const [notice, setNotice] = useState('')
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const featured = favorites[featuredIndex]
  const main = useRef<HTMLElement>(null)
  const bagCount = bag.reduce((sum, line) => sum + line.count, 0)
  const total = bag.reduce((sum, line) => sum + line.count * products[line.id - 1].price, 0)

  useEffect(() => {
    function sync() { setRoute(currentRoute()); setMega(''); setPanel(null) }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    if (route.view !== 'contact') window.scrollTo(0, 0)
    else requestAnimationFrame(() => document.getElementById('contact')?.scrollIntoView())
  }, [route])
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 2400)
    return () => window.clearTimeout(timer)
  }, [notice])

  function enter() {
    if (leaving) return
    sessionStorage.setItem('delbar-issue-entered', 'yes')
    setLeaving(true)
    window.setTimeout(() => {
      setEntered(true)
      requestAnimationFrame(() => main.current?.focus({ preventScroll: true }))
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 630)
  }
  function toggleWish(id: number) {
    setWishlist(previous => previous.includes(id) ? previous.filter(i => i !== id) : [...previous, id])
  }
  function openProduct(product: Product) { setSelected(product); setSize(''); setPanel('product') }
  function openPanel(next: typeof panel) { setMega(''); setPanel(next) }
  function addToBag() {
    if (selected.sized && !size) return
    const chosen = selected.sized ? size : 'تک‌سایز'
    setBag(previous => previous.some(line => line.id === selected.id && line.size === chosen) ?
      previous.map(line => line.id === selected.id && line.size === chosen ? { ...line, count: line.count + 1 } : line) :
      [...previous, { id: selected.id, size: chosen, count: 1 }])
    setPanel('bag')
    setNotice('محصول به سبد خرید اضافه شد.')
  }
  function changeQuantity(line: BagLine, by: number) {
    setBag(previous => previous.map(item => item.id === line.id && item.size === line.size ? { ...item, count: item.count + by } : item).filter(item => item.count > 0))
  }

  const category = categories.find(item => item.id === route.category)
  const catalog = route.view === 'shop'
  const story = route.view === 'story'
  const listing = route.category === 'new' ? arrivals : route.category === 'offers' ? offers : products.filter(product =>
    (!category || product.cat === category.id) && (route.sub === -1 || product.sub === route.sub))
  const catalogTitle = route.category === 'offers' ? 'پیشنهادات ویژه' : category?.sub[route.sub] || category?.label || 'همه محصولات'
  const hrefShop = (cat = 'all', sub = -1) => `#shop/${cat}${sub < 0 ? '' : `/${sub}`}`
  const megaCats = mega === 'clothing' ? categories.slice(1, 4) : categories.filter(item => item.id === mega)
  const activeMobileCat = categories.find(item => item.id === menuCat) ?? categories[0]
  const contactOrder = `${whatsapp}?text=${encodeURIComponent(`سلام، برای استعلام موجودی این محصولات پیام می‌دهم:\n${bag.map(line => `${products[line.id - 1].name}، ${line.size} × ${line.count.toLocaleString('fa-IR')}`).join('\n')}`)}`

  function productCard(product: Product, ratio = 'aspect-[2/3]', placement = '') {
    const wished = wishlist.includes(product.id)
    return <article key={product.id} className={`min-w-0 ${placement}`}>
      <div className="relative">
        <button className="group block w-full text-start" onClick={() => openProduct(product)} aria-label={`مشاهده ${product.name}`}>
          <Photo name={`product-${product.id}`} alt={product.name} className={`${ratio} [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.04]`} />
        </button>
        <button aria-label={`علاقه‌مندی: ${product.name}`} aria-pressed={wished} onClick={() => toggleWish(product.id)} className={`${square} absolute start-2 top-2 bg-ivory hover:bg-beige`}><Icon name="heart" filled={wished} /></button>
      </div>
      <button className="mt-1 flex min-h-11 items-center text-start text-sm font-semibold hover:underline" onClick={() => openProduct(product)}>{product.name}</button>
      <Price product={product} />
    </article>
  }

  if (!entered) return <main dir="rtl" className="relative isolate min-h-svh overflow-hidden bg-shadow text-ivory" aria-label="کمپین مزون دلبر">
    <Photo name="issue-cover" mobile="issue-cover-mobile" alt="مدل با پالتوی مجسمه‌وار زیتونی، در گذرگاهی سنگی" className="absolute inset-0 -z-20 h-full w-full animate-film [&_img]:object-[center_24%] md:[&_img]:object-[44%_center]" eager />
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#211d18_2%,rgba(33,29,24,.78)_28%,transparent_67%,rgba(33,29,24,.55))] md:bg-[linear-gradient(0deg,rgba(27,23,19,.76),transparent_29%,transparent_76%,rgba(27,23,19,.65)),linear-gradient(270deg,rgba(27,23,19,.68),rgba(27,23,19,.12)_49%,transparent_68%)]" />
    <div className="mx-auto grid min-h-svh w-[88%] grid-rows-[auto_1fr_auto] md:w-[91%]">
      <header className="flex items-center justify-between gap-4 border-b border-ivory/60 py-4 md:py-5">
        <Logo light className="w-[104px] md:w-[125px]" />
        <p dir="ltr" lang="en" className={`${issueLabel} text-left`}>DELBAR MEZON <span className="hidden md:inline">—</span><br className="md:hidden" /> ISSUE N° 01</p>
      </header>
      <div className="flex items-end pb-7 md:items-center md:pb-0">
        <div className="w-full max-w-[710px] animate-reveal [animation-delay:150ms] md:w-[52%] md:pe-[3vw]">
          <p dir="ltr" lang="en" className={`${issueLabel} mb-4 flex items-center gap-3 md:mb-6`}><span className="h-px w-9 bg-ivory" /> THE CAMPAIGN</p>
          <h1 dir="ltr" lang="en" className="font-display text-[clamp(3.65rem,9vw,10.5rem)] leading-[.82] tracking-[-.072em]">Form <em className="font-normal">of</em><br/><span className="ms-[.26em]">Feeling<span className="tracking-normal">.</span></span></h1>
          <div className="mt-6 flex flex-wrap items-center justify-start gap-x-6 gap-y-3 md:mt-9">
            <button onClick={enter} dir="ltr" lang="en" className="group inline-flex min-h-12 items-center gap-6 border border-ivory bg-ivory px-5 text-sm font-semibold tracking-[.16em] text-taupe transition-colors hover:bg-shadow hover:text-ivory">SHOP NOW <Icon name="diagonal" /></button>
            <p className="text-sm font-medium">وقتی پارچه شکلِ احساس می‌گیرد.</p>
          </div>
        </div>
      </div>
      <footer className="flex items-center justify-between gap-3 border-t border-ivory/60 py-4 md:py-5">
        <p className="text-sm">فصل اول / فرمِ احساس</p>
        <p className={`${issueLabel} text-left`} dir="ltr" lang="en">FRAME 01 <span className="hidden sm:inline">/ IN MOTION</span></p>
      </footer>
    </div>
    {leaving && <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 animate-curtain bg-ivory" />}
  </main>

  return <div dir="rtl" className="animate-reveal bg-ivory text-taupe">
    <a href="#main-content" onClick={event => { event.preventDefault(); main.current?.focus() }} className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-ivory focus:p-4">رفتن به محتوای اصلی</a>
    <header className="sticky top-0 z-30 border-b border-taupe/20 bg-ivory" onKeyDown={event => {
      if (event.key === 'Escape' && mega) { document.getElementById(`nav-${mega}`)?.focus(); setMega('') }
    }}>
      <div className="grid h-[72px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8 lg:h-[80px] lg:px-[5%]">
        <nav aria-label="منوی اصلی" className="hidden items-center gap-[clamp(.5rem,1.5vw,1.7rem)] whitespace-nowrap lg:flex">
          <a className="inline-flex min-h-11 items-center text-sm hover:underline" href={hrefShop('new')} onClick={() => setMega('')}>جدیدترین‌ها</a>
          {[['clothing', 'لباس'], ['accessories', 'اکسسوری'], ['perfume', 'عطر'], ['scarves', 'شال']].map(([id, label]) =>
            <button key={id} id={`nav-${id}`} aria-expanded={mega === id} aria-controls="mega-menu" className={`min-h-11 border-b text-sm ${mega === id ? 'border-olive' : 'border-transparent hover:border-olive'}`} onClick={() => setMega(mega === id ? '' : id)}>{label}</button>)}
          <a className="inline-flex min-h-11 items-center text-sm hover:underline" href="#story" onClick={() => setMega('')}>درباره ما</a>
        </nav>
        <button className={`${square} justify-self-start lg:hidden`} aria-label="باز کردن منو" onClick={() => openPanel('menu')}><Icon name="menu" /></button>
        <a href="#home" className="col-start-2 flex min-h-11 items-center" onClick={() => setMega('')}><Logo className="w-[102px] lg:w-[120px]" /></a>
        <div className="flex justify-self-end">
          <button aria-label="حساب کاربری من" className={`${square} hidden lg:inline-flex`} onClick={() => openPanel('account')}><Icon name="user" /></button>
          <button aria-label="علاقه‌مندی‌ها" className={`${square} hidden lg:inline-flex`} onClick={() => openPanel('wishlist')}><Icon name="heart" filled={wishlist.length > 0} /></button>
          <button aria-label={`سبد خرید، ${bagCount.toLocaleString('fa-IR')} محصول`} className={`${square} relative`} onClick={() => openPanel('bag')}><Icon name="bag" />{bagCount > 0 && <span className="absolute top-0 end-0 bg-taupe px-1 text-xs text-ivory">{bagCount.toLocaleString('fa-IR')}</span>}</button>
        </div>
      </div>
      <div id="mega-menu" hidden={!mega} className="absolute inset-x-0 top-full hidden border-y border-taupe/20 bg-ivory shadow-lg lg:block lg:[&[hidden]]:hidden">
        <div className={`${wrap} grid grid-cols-3 gap-8 py-7`}>
          {megaCats.map(item => <div key={item.id}>
            <a href={hrefShop(item.id)} onClick={() => setMega('')} className="group flex items-end gap-4">
              <Photo name={`product-${item.image}`} alt="" className="aspect-[5/4] w-2/3 [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105" />
              <span className={textLink}>{item.label}</span>
            </a>
            <div className="mt-2 flex flex-wrap gap-x-5">{item.sub.map((label, i) => <a href={hrefShop(item.id, i)} key={label} onClick={() => setMega('')} className="inline-flex min-h-11 items-center text-sm hover:underline">{label}</a>)}</div>
          </div>)}
        </div>
      </div>
    </header>
    {mega && <button type="button" tabIndex={-1} aria-label="بستن منو" className="fixed inset-0 z-20 hidden bg-shadow/40 lg:block" onClick={() => setMega('')} />}

    <main id="main-content" ref={main} tabIndex={-1}>
      {catalog ? <section className={`${wrap} py-10 md:py-16`}>
        <p className="mb-4 text-sm"><a href="#home" className="underline underline-offset-4">صفحه اصلی</a> / فروشگاه</p>
        <h1 className="text-3xl font-medium md:text-5xl">{catalogTitle}</h1>
        <nav aria-label="دسته‌بندی محصولات" className="mt-8 flex gap-4 overflow-x-auto pb-4 md:gap-6">
          {[{ id: 'all', label: 'همه محصولات', image: 8 }, ...categories, { id: 'offers', label: 'پیشنهادات ویژه', image: 5 }].map(item =>
            <a key={item.id} href={hrefShop(item.id)} aria-current={route.category === item.id ? 'page' : undefined} className={`w-23 shrink-0 border-b-2 pb-2 sm:w-29 ${route.category === item.id ? 'border-olive font-semibold' : 'border-transparent hover:border-taupe'}`}>
              <Photo name={`product-${item.image}`} alt="" className="aspect-square" /><span className="flex min-h-11 items-center text-sm">{item.label}</span>
            </a>)}
        </nav>
        {Boolean(category?.sub.length) && <nav aria-label="زیر‌دسته‌ها" className="mt-3 flex flex-wrap gap-2">
          {['همه', ...(category?.sub ?? [])].map((label, i) => <a key={label} href={hrefShop(route.category, i - 1)} aria-current={route.sub === i - 1 ? 'page' : undefined} className={`inline-flex min-h-11 items-center border border-taupe/35 px-4 text-sm ${route.sub === i - 1 ? 'bg-taupe text-ivory' : 'hover:bg-beige'}`}>{label}</a>)}
        </nav>}
        <p className="mt-8 border-t border-taupe/25 pt-4 text-sm">{listing.length.toLocaleString('fa-IR')} محصول</p>
        {listing.length ? <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">{listing.map(item => productCard(item))}</div> :
          <div className="mt-6 bg-beige p-8 text-center"><p>در حال حاضر محصولی در این دسته به نمایش گذاشته نشده است.</p><a className={`${textLink} mt-3`} href={hrefShop()}>مشاهده همه محصولات <Icon name="left" /></a></div>}
      </section> : story ? <article className={`${wrap} py-10 sm:py-16`}>
        <a className={textLink} href="#home">بازگشت به صفحه اصلی</a>
        <div className="mt-8 grid items-center gap-8 md:grid-cols-[1fr_.85fr] md:gap-14">
          <div><p className="mb-5 text-xs tracking-[.2em]" lang="en" dir="ltr">THE DELBAR JOURNAL / 01</p><h1 className="font-serif text-6xl sm:text-8xl" lang="en" dir="ltr">Our Story</h1><h2 className="mt-5 text-2xl">داستان دلبر</h2><p className="mt-5 max-w-lg leading-9">دلبر از علاقه به لباس‌هایی شکل گرفت که با یک‌بار پوشیدن تمام نمی‌شوند؛ لباس‌هایی که همراه لحظه‌های زندگی می‌مانند. برای ما زیبایی در جنس پارچه، افت یک آستین و احساسی نهفته است که لباس به شما می‌دهد.</p><p className="mt-4 max-w-lg leading-9">ما به انتخاب‌های آرام و آگاهانه باور داریم. در دلبر، از کت‌های خوش‌دوخت تا شال‌های نرم و رایحه‌های گرم، هر قطعه فرصتی است تا روایت خودتان را بنویسید.</p><a href="#contact" className={`${textLink} mt-6`}>ارتباط با دلبر <Icon name="left" /></a></div>
          <Photo name="issue-atelier" alt="چیدمان پارچه‌ها روی میز آتلیه" className="aspect-[3/4]" />
        </div>
      </article> : <>
        <section className="grid w-full bg-ivory md:min-h-[590px] md:grid-cols-[.79fr_1.45fr]">
          <div className="relative isolate flex flex-col justify-between gap-7 px-[6vw] pb-8 pt-8 md:pb-11 md:pt-10">
            <p lang="en" dir="ltr" className={`${issueLabel} text-start`}>01 / THE COLLECTION</p>
            <div>
              <h1 lang="en" dir="ltr" className="font-display text-[clamp(3.75rem,7vw,8.4rem)] leading-[.84] tracking-[-.065em]">In<br className="hidden md:block" /> <em>Motion.</em></h1>
              <p className="mt-5 text-lg font-semibold md:mt-8">لباس، در حرکت جان می‌گیرد.</p>
              <p className="mt-2 max-w-xs text-sm leading-7">برش‌های آزاد و لایه‌های گرم، برای روزهایی که به ریتم خودتان می‌گذرانید.</p>
            </div>
            <a href={hrefShop()} className={`${textLink} self-start`}>کشف مجموعه <Icon name="left" /></a>
          </div>
          <figure className="relative flex flex-col bg-beige">
            <Photo name="issue-spread" mobile="issue-spread-mobile" alt="دو مدل از مجموعه‌ی دلبر در حیاطی با دیوارهای خاکی و سایه‌های بلند" className="min-h-0 flex-1 aspect-[5/6] md:aspect-auto [&_img]:object-[center_54%]" eager />
            <figcaption dir="ltr" lang="en" className={`${issueLabel} flex justify-between gap-2 border-t border-taupe/30 px-4 py-3 md:px-6`}><span>PLATE 01</span><span>FORM / LIGHT / MOVEMENT</span></figcaption>
          </figure>
        </section>
        <Marquee />

        <section className={`${wrap} py-14 md:py-24`}>
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-taupe/40 pt-4">
            <div><p className={issueLabel} dir="ltr" lang="en">02 / THE WARDROBE</p><h2 className="mt-3 text-xl font-medium sm:text-2xl">فهرست کمد دلبر</h2></div>
            <p className="max-w-xs text-sm leading-7">از ساختار یک کت تا نرمی یک شال؛ مجموعه را از جزئیاتش کشف کنید.</p>
          </div>
          <div className="mt-7 grid grid-cols-[1.25fr_.75fr] items-start gap-x-3 gap-y-6 md:grid-cols-[1.21fr_.83fr_.74fr] md:gap-x-[5%]">
            {[{ item: categories[3], image: 'product-3', ratio: 'aspect-[4/5]' }, { item: categories[6], image: 'issue-portrait', ratio: 'aspect-[3/4]' }].map(({ item, image, ratio }, i) => <a key={item.id} href={hrefShop(item.id)} className={`group block min-w-0 ${i ? 'mt-13 md:mt-25' : ''}`}>
              <Photo name={image} alt={item.label} className={`${ratio} [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.045]`} />
              <div className="flex min-h-12 items-center justify-between gap-1 border-b border-taupe/35 text-sm font-semibold md:text-base"><span>{item.label}</span><span className="shrink-0"><Icon name="diagonal" /></span></div>
            </a>)}
            <nav aria-label="دسته‌بندی‌های فروشگاه" className="col-span-2 border-y border-taupe/35 md:col-span-1 md:mt-12">
              {[categories[1], categories[2], categories[4], categories[5], categories[0]].map((item, i) => <a key={item.id} href={hrefShop(item.id)} className="group flex min-h-14 items-center gap-3 border-t border-taupe/25 px-1 first:border-t-0 hover:bg-beige md:gap-5 md:px-2">
                <span dir="ltr" aria-hidden="true" className="font-display text-lg">{String(i + 3).padStart(2, '0')}</span><span className="flex-1 text-sm font-medium">{item.label}</span><Icon name="diagonal" />
              </a>)}
            </nav>
          </div>
        </section>

        <section className={`${wrap} pb-16 md:pb-25`}>
          <div className="flex flex-wrap items-end justify-between gap-x-7 gap-y-4 border-t border-taupe/40 pt-4">
            <div><p className={issueLabel} dir="ltr" lang="en">03 / JUST IN</p><h2 lang="en" dir="ltr" className="mt-3 font-display text-[clamp(2.85rem,7vw,7rem)] leading-[.92] tracking-[-.065em]">New <em>Arrivals</em></h2><p className="mt-4 text-base font-medium">جدیدترین محصولات</p></div>
            <a href={hrefShop()} className={textLink}><span lang="en" dir="ltr" className="tracking-[.15em]">SHOP ALL</span><span className="sr-only">مشاهده همه محصولات</span><Icon name="left" /></a>
          </div>
          <div className="mt-7 grid grid-cols-2 items-start gap-x-3 gap-y-8 md:grid-cols-12 md:gap-x-5">
            {productCard(arrivals[0], 'aspect-[4/5]', 'col-span-2 md:col-span-4')}
            {productCard(arrivals[1], 'aspect-[3/4]', 'md:col-span-2 md:mt-24')}
            {productCard(arrivals[2], 'aspect-[3/4] md:aspect-[4/5]', 'md:col-span-3 md:mt-9')}
            {productCard(arrivals[3], 'aspect-[4/3] md:aspect-[5/6] [&_img]:object-center', 'col-span-2 md:col-span-3 md:mt-28')}
          </div>
        </section>

        <section className="bg-taupe text-ivory">
          <div className="grid md:grid-cols-[.95fr_1.05fr]">
            <figure className="relative min-w-0 md:order-2">
              <Photo name="picks" alt="مدل با بلیزر تیره، نشسته در نور آتلیه" className="aspect-[5/4] md:absolute md:inset-0 md:h-full md:aspect-auto [&_img]:object-[center_36%]" />
              <figcaption lang="en" dir="ltr" className={`${issueLabel} absolute bottom-0 end-0 bg-taupe px-4 py-3`}>PLATE 02 / THE PRIVATE EDIT</figcaption>
            </figure>
            <div className="min-w-0 px-[6vw] py-10 md:py-16">
              <p className={`${issueLabel} border-b border-ivory/50 pb-4`} dir="ltr" lang="en">04 / THE PRIVATE EDIT</p>
              <h2 lang="en" dir="ltr" className="mt-6 font-display text-[clamp(2.9rem,6.2vw,6.3rem)] leading-[.92] tracking-[-.065em]">Delbar <em>Picks</em></h2>
              <p className="mt-5 text-base font-semibold">پیشنهادات ویژه‌ی دلبر</p>
              <p className="mt-2 text-sm leading-7">قطعه‌هایی که دوست داریم، با قیمت ویژه‌ی این شماره.</p>
              <ul className="mt-6 divide-y divide-ivory/45 border-y border-ivory/45">
                {offers.map(item => <li key={item.id}><button onClick={() => openProduct(item)} className="group flex min-h-20 w-full items-center gap-3 py-2 text-start hover:underline">
                  <Photo name={`product-${item.id}`} alt="" className="aspect-square w-[60px] shrink-0 sm:w-17" /><span className="min-w-0 flex-1"><span className="mb-1 block text-sm font-semibold">{item.name}</span><Price product={item} /></span><span className="shrink-0"><Icon name="diagonal" /></span>
                </button></li>)}
              </ul>
              <a href={hrefShop('offers')} className={`${textLink} mt-5`}>مشاهده پیشنهادهای ویژه <Icon name="left" /></a>
            </div>
          </div>
        </section>

        <section className={`${wrap} py-16 md:py-26`}>
          <div className="flex items-center justify-between gap-4 border-y border-taupe/40 py-3">
            <p className={issueLabel} lang="en" dir="ltr">05 / THE JOURNAL</p><p className="text-sm">یادداشت‌های آتلیه</p>
          </div>
          <div className="relative isolate mt-6 grid grid-cols-12 items-start gap-x-3 md:mt-8 md:gap-x-6">
            <Photo name="issue-portrait" alt="پرتره‌ی زنی با شال حریر در باد" className="col-span-7 col-start-6 row-start-1 aspect-[3/4] md:col-span-5 md:col-start-8" />
            <Photo name="issue-atelier" alt="دست‌های طراح در حال کار با پارچه در آتلیه" className="col-span-5 col-start-1 row-start-1 mt-[48%] aspect-[4/5] md:col-span-4 md:col-start-2 md:mt-[55%] md:aspect-[5/4]" />
            <h2 dir="ltr" lang="en" className="z-10 col-span-10 col-start-2 row-start-1 mt-[27%] w-fit bg-ivory px-[.14em] pb-[.08em] font-display text-[clamp(2.95rem,8.9vw,9.4rem)] leading-[.87] tracking-[-.075em] md:col-start-3 md:mt-[18%]">Our <em>Story</em></h2>
            <div className="col-span-12 mt-6 md:col-span-5 md:col-start-2 md:mt-9">
              <p className="text-lg font-semibold md:text-2xl">زیبایی، پیش از آن‌که دیده شود، حس می‌شود.</p>
              <p className="mt-4 max-w-lg text-sm leading-8">دلبر از لمس پارچه و نگاه به افتِ یک آستین آغاز شد. برای ما، خوب پوشیدن یعنی پیدا کردن لباسی که به حرکت و زندگیِ شما شکل بدهد، نه لباسی که شما را به شکل خود درآورد.</p>
              <a href="#story" className={`${textLink} mt-4`}>داستان دلبر <Icon name="left" /></a>
            </div>
          </div>
        </section>

        <section className="bg-beige py-13 md:py-20">
          <div className={`${wrap} grid items-center gap-7 md:grid-cols-[1fr_.82fr] md:gap-[9%]`}>
            <div className="min-w-0">
              <p className={issueLabel} dir="ltr" lang="en">06 / THE MOST LOVED</p>
              <h2 lang="en" dir="ltr" className="mt-4 font-display text-[clamp(2.85rem,6.4vw,6.8rem)] leading-[.92] tracking-[-.065em]">Best <em>Sellers</em></h2>
              <p className="mb-6 mt-4 text-base font-medium">پرفروش‌ترین محصولات</p>
              <ul aria-label="انتخاب محصول پرفروش" className="divide-y divide-taupe/30 border-y border-taupe/30">
                {favorites.map((item, i) => <li key={item.id}><button aria-pressed={featuredIndex === i} onClick={() => setFeaturedIndex(i)} className={`flex min-h-13 w-full items-center gap-3 border-s-2 px-2 text-start transition-colors sm:gap-5 sm:px-4 ${featuredIndex === i ? 'border-olive bg-ivory' : 'border-transparent hover:bg-ivory/60'}`}>
                  <span dir="ltr" className="font-display text-lg">{String(i + 1).padStart(2, '0')}</span><span className="flex-1 text-sm font-medium">{item.name}</span><Icon name="left" />
                </button></li>)}
              </ul>
            </div>
            <div key={featured.id} className="animate-reveal border-b border-taupe/40 pb-3 md:ms-[6%]">{productCard(featured, 'aspect-[5/4] md:aspect-[4/5]')}</div>
          </div>
        </section>
      </>}
      {!catalog && <section id="contact" className={`${wrap} scroll-mt-24 py-15 md:py-24`}>
        <div className="border-y border-taupe/40 py-4">
          <p className={issueLabel} lang="en" dir="ltr">07 / CORRESPONDENCE</p>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <h2 lang="en" dir="ltr" className="font-display text-[clamp(2.85rem,8vw,8rem)] leading-[.9] tracking-[-.065em]">Dear <em>Delbar,</em></h2>
            <p className="max-w-xs pb-1 text-sm leading-7">برای انتخاب لباس یا هماهنگی بازدید از مزون، برایمان بنویسید.</p>
          </div>
        </div>
        <dl className="grid grid-cols-1 divide-y divide-taupe/35 border-b border-taupe/40 md:grid-cols-3 md:divide-x md:divide-x-reverse md:divide-y-0">
          <div className="p-4 md:p-6"><dt className="text-sm font-semibold">واتس‌اپ</dt><dd><a href={whatsapp} target="_blank" rel="noreferrer" dir="ltr" className="inline-flex min-h-11 items-center gap-3 text-lg hover:underline">09380184440 <Icon name="diagonal" /></a></dd></div>
          <div className="p-4 md:p-6"><dt className="text-sm font-semibold">اینستاگرام</dt><dd><a href={instagram} target="_blank" rel="noreferrer" dir="ltr" className="inline-flex min-h-11 items-center gap-3 text-lg hover:underline">@Delbar.mezon <Icon name="diagonal" /></a></dd></div>
          <div className="p-4 md:p-6"><dt className="text-sm font-semibold">نشانی مزون</dt><dd className="mt-2 text-sm leading-7">{address}</dd></div>
        </dl>
      </section>}
    </main>

    <footer className="bg-taupe pb-22 pt-10 text-ivory lg:pb-6">
      <div className={`${wrap} grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-[1.1fr_.65fr_1fr_.9fr] md:gap-8`}>
        <div className="col-span-2 md:col-span-1"><a href="#home" className="inline-flex min-h-11 items-center"><Logo light className="w-27" /></a><p className="mt-3 text-sm leading-7">لباس‌هایی برای ریتمِ زندگیِ شما.</p></div>
        <nav aria-label="پیوندهای پایانی" className="flex flex-col items-start text-sm">
          <h2 className="mb-2 font-semibold">مزون دلبر</h2>
          {[['فروشگاه', hrefShop()], ['داستان دلبر', '#story'], ['ارتباط با دلبر', '#contact']].map(([label, href]) => <a key={label} href={href} className="inline-flex min-h-11 items-center hover:underline">{label}</a>)}
        </nav>
        <nav aria-label="دسته‌بندی‌های پایانی" className="text-sm">
          <h2 className="mb-2 font-semibold">مجموعه‌ها</h2>
          <div className="flex flex-wrap gap-x-4">{categories.slice(1).map(item => <a key={item.id} href={hrefShop(item.id)} className="inline-flex min-h-11 items-center hover:underline">{item.label}</a>)}</div>
        </nav>
        <div className="col-span-2 text-sm md:col-span-1"><h2 className="mb-2 font-semibold">در تماس بمانیم</h2><a href={instagram} target="_blank" rel="noreferrer" dir="ltr" className="inline-flex min-h-11 items-center gap-2 hover:underline"><Icon name="insta" /> @Delbar.mezon</a><br/><a href={whatsapp} target="_blank" rel="noreferrer" dir="ltr" className="inline-flex min-h-11 items-center hover:underline">09380184440</a><p className="leading-7">{address}</p></div>
        <div className="col-span-full flex flex-wrap justify-between gap-3 border-t border-ivory/45 pt-4"><p className="text-sm">تمام حقوق متعلق به مزون دلبر است.</p><p className={issueLabel} dir="ltr" lang="en">DELBAR MEZON / ISSUE 01</p></div>
      </div>
    </footer>
    <nav aria-label="دسترسی سریع" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-taupe/30 bg-ivory pb-[env(safe-area-inset-bottom)] lg:hidden">
      <a href={hrefShop()} aria-current={catalog ? 'page' : undefined} className={`flex min-h-15 flex-col items-center justify-center px-1 py-1.5 text-center text-sm leading-4 ${catalog ? 'bg-beige font-semibold' : ''}`}><Icon name="shop" /><span className="mt-1">فروشگاه</span></a>
      {([
        ['menu', 'menu', 'منو'], ['bag', 'bag', 'سبد خرید'], ['wishlist', 'heart', 'علاقه‌مندی'], ['account', 'user', 'حساب کاربری من'],
      ] as const).map(([id, icon, label]) => <button key={id} onClick={() => openPanel(id)} aria-haspopup="dialog" aria-expanded={panel === id} className={`relative flex min-h-15 flex-col items-center justify-center px-1 py-1.5 text-center text-sm leading-4 ${panel === id ? 'bg-beige font-semibold' : ''}`}><Icon name={icon} filled={id === 'wishlist' && wishlist.length > 0} /><span className="mt-1">{label}</span>{id === 'bag' && bagCount > 0 && <span className="absolute top-1 end-[13%] bg-taupe px-1 text-xs text-ivory">{bagCount.toLocaleString('fa-IR')}</span>}</button>)}
    </nav>

    <p role="status" className="sr-only">{notice}</p>
    {panel && <Drawer key={panel} title={{ menu: 'منوی دلبر', bag: 'سبد خرید', wishlist: 'علاقه‌مندی‌ها', account: 'حساب کاربری من', product: 'جزئیات محصول' }[panel]} onClose={() => setPanel(null)}>
      {panel === 'menu' && <div className="grid flex-1 grid-cols-[.8fr_1.2fr]">
        <nav aria-label="دسته‌های اصلی" className="bg-beige py-3">
          {categories.map(item => <button key={item.id} aria-pressed={menuCat === item.id} className={`min-h-13 w-full border-s-2 px-3 text-start text-sm ${menuCat === item.id ? 'border-olive bg-ivory font-semibold' : 'border-transparent hover:bg-ivory/60'}`} onClick={() => setMenuCat(item.id)}>{item.label}</button>)}
          <a className="flex min-h-13 items-center px-4 text-sm hover:underline" href="#story" onClick={() => setPanel(null)}>درباره ما</a>
          <a className="flex min-h-13 items-center px-4 text-sm hover:underline" href="#contact" onClick={() => setPanel(null)}>ارتباط با دلبر</a>
        </nav>
        <div key={activeMobileCat.id} className="min-w-0 animate-reveal p-3 sm:p-5">
          <a href={hrefShop(activeMobileCat.id)} onClick={() => setPanel(null)} className="block">
            <Photo name={`product-${activeMobileCat.image}`} alt={activeMobileCat.label} className="aspect-[5/6] max-h-64" />
            <span className={`${textLink} mt-1`}>مشاهده همه <Icon name="left" /></span>
          </a>
          <div className="mt-2 divide-y divide-taupe/20">{activeMobileCat.sub.map((label, i) => <a href={hrefShop(activeMobileCat.id, i)} onClick={() => setPanel(null)} key={label} className="flex min-h-11 items-center text-sm hover:underline">{label}</a>)}</div>
        </div>
      </div>}
      {panel === 'product' && <div className="p-5 sm:p-8">
        <Photo key={selected.id} name={`product-${selected.id}`} alt={selected.name} className="mx-auto aspect-[2/3] w-full max-w-[270px]" />
        <div className="mt-4 flex items-center justify-between gap-3"><h3 className="text-xl font-medium">{selected.name}</h3><button className={square} aria-label={`علاقه‌مندی: ${selected.name}`} aria-pressed={wishlist.includes(selected.id)} onClick={() => toggleWish(selected.id)}><Icon name="heart" filled={wishlist.includes(selected.id)} /></button></div>
        <Price product={selected} /><p className="mt-3 text-sm">رنگ: {selected.color}</p>
        {selected.sized && <fieldset className="mt-5"><legend className="mb-2 text-sm">انتخاب اندازه</legend><div className="flex gap-2">{sizes.map(option => <button key={option} aria-pressed={size === option} onClick={() => setSize(option)} className={`${square} border border-taupe/40 ${size === option ? 'bg-taupe text-ivory hover:bg-taupe' : ''}`}>{option}</button>)}</div></fieldset>}
        <button className={`${solid} mt-6 w-full disabled:cursor-not-allowed disabled:bg-beige disabled:text-taupe`} disabled={selected.sized && !size} onClick={addToBag}>افزودن به سبد خرید <Icon name="bag" /></button>
      </div>}
      {panel === 'wishlist' && <div className="p-5 sm:p-8">
        {wishlist.length ? <div className="grid grid-cols-2 gap-x-4 gap-y-8">{products.filter(item => wishlist.includes(item.id)).map(item => productCard(item))}</div> : <p className="leading-8">هنوز محصولی را به علاقه‌مندی‌ها اضافه نکرده‌اید. برای افزودن، نشان قلب کنار محصول را انتخاب کنید.</p>}
      </div>}
      {panel === 'bag' && <div className="p-5 sm:p-8">
        {bag.length ? <><ul className="divide-y divide-taupe/25">
          {bag.map(line => {
            const item = products[line.id - 1]
            return <li key={`${line.id}-${line.size}`} className="flex gap-4 py-4"><Photo name={`product-${item.id}`} alt="" className="aspect-[2/3] w-18 shrink-0" />
              <div className="flex-1"><p className="font-medium">{item.name}</p><p className="mt-2 text-sm">{line.size} · {money(item.price)}</p>
                <div className="mt-2 flex items-center gap-1"><button className={`${square} border border-taupe/30`} aria-label={`افزایش تعداد ${item.name}`} onClick={() => changeQuantity(line, 1)}>+</button><span className="px-2">{line.count.toLocaleString('fa-IR')}</span><button className={`${square} border border-taupe/30`} aria-label={`کاهش تعداد ${item.name}`} onClick={() => changeQuantity(line, -1)}>−</button><button className="min-h-11 px-2 text-sm underline" onClick={() => changeQuantity(line, -line.count)}>حذف</button></div>
              </div></li>
          })}
        </ul><p className="mt-6 flex justify-between gap-4 border-t border-taupe/25 pt-4 font-semibold"><span>جمع سبد خرید</span><span>{money(total)}</span></p>
        <a href={contactOrder} target="_blank" rel="noreferrer" className={`${solid} mt-5 w-full`}>استعلام سبد در واتس‌اپ <Icon name="left" /></a><p className="mt-4 text-sm leading-7">این سبد فقط در همین بازدید باقی می‌ماند. برای خرید، موجودی و قیمت را در واتس‌اپ استعلام کنید.</p></> : <><p>سبد خرید شما خالی است.</p><a href={hrefShop()} onClick={() => setPanel(null)} className={`${textLink} mt-4`}>مشاهده فروشگاه <Icon name="left" /></a></>}
      </div>}
      {panel === 'account' && <div className="p-5 sm:p-8"><p className="max-w-sm leading-8">در نسخه‌ی نمایشی، ورود و ثبت‌نام فعال نیست. برای پیگیری خرید یا دریافت راهنمایی با دلبر در تماس باشید.</p><a href={whatsapp} target="_blank" rel="noreferrer" className={`${solid} mt-6`}>ارتباط در واتس‌اپ <Icon name="left" /></a></div>}
    </Drawer>}
  </div>
}
