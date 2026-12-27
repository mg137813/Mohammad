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
  { id: 1, name: 'بلیزر کلاسیک شن', price: 3890000, cat: 'outerwear', sub: 0, color: 'بژ شنی', sized: true },
  { id: 2, name: 'شومیز ساتن فندقی', price: 1890000, cat: 'tops', sub: 0, color: 'فندقی', sized: true },
  { id: 3, name: 'ترنچ‌کت زیتونی', price: 4590000, cat: 'outerwear', sub: 3, color: 'زیتونی', sized: true },
  { id: 4, name: 'شلوار جین واید زغالی', price: 2250000, cat: 'pants', sub: 0, color: 'زغالی', sized: true },
  { id: 5, name: 'گوشواره طلایی پیچ', price: 780000, cat: 'accessories', sub: 0, color: 'طلایی', sized: false },
  { id: 6, name: 'ادوپرفیوم کهربا', price: 2750000, cat: 'perfume', sub: 2, color: 'کهربایی', sized: false },
  { id: 7, name: 'شال ساتن قهوه‌ای', price: 980000, cat: 'scarves', sub: 0, color: 'قهوه‌ای', sized: false },
  { id: 8, name: 'بافت یقه‌گرد استخوانی', price: 1980000, cat: 'tops', sub: 4, color: 'استخوانی', sized: true },
]
type Product = typeof products[number]
type BagLine = { id: number; size: string; count: number }
const arrivals = products.slice(0, 4)
const favorites = [products[6], products[7], products[4], products[2]]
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

function SectionTitle({ en, fa, index }: { en: string; fa: string; index?: string }) {
  return <div>
    {index && <p className="mb-3 text-xs font-semibold tracking-[.2em]" dir="ltr" lang="en">{index}</p>}
    <h2 className="font-serif text-[clamp(2.65rem,6vw,6.1rem)] leading-[.88] tracking-[-.035em]" lang="en" dir="ltr">{en}</h2>
    <p className="mt-4 text-base font-medium sm:text-lg">{fa}</p>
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
  const [entered, setEntered] = useState(() => Boolean(window.location.hash) || sessionStorage.getItem('delbar-entered') === 'yes')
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
    sessionStorage.setItem('delbar-entered', 'yes')
    setLeaving(true)
    window.setTimeout(() => {
      setEntered(true)
      requestAnimationFrame(() => main.current?.focus({ preventScroll: true }))
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500)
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
  const listing = route.category === 'new' ? arrivals : products.filter(product =>
    (!category || product.cat === category.id) && (route.sub === -1 || product.sub === route.sub))
  const catalogTitle = category?.sub[route.sub] || category?.label || 'همه محصولات'
  const hrefShop = (cat = 'all', sub = -1) => `#shop/${cat}${sub < 0 ? '' : `/${sub}`}`
  const megaCats = mega === 'clothing' ? categories.slice(1, 4) : categories.filter(item => item.id === mega)
  const activeMobileCat = categories.find(item => item.id === menuCat) ?? categories[0]
  const contactOrder = `${whatsapp}?text=${encodeURIComponent(`سلام، برای استعلام موجودی این محصولات پیام می‌دهم:\n${bag.map(line => `${products[line.id - 1].name}، ${line.size} × ${line.count.toLocaleString('fa-IR')}`).join('\n')}`)}`

  function productCard(product: Product, popular = false, offset = false) {
    const wished = wishlist.includes(product.id)
    return <article key={product.id} className={offset ? 'md:mt-12' : undefined}>
      <div className="relative">
        <button className="group block w-full text-start" onClick={() => openProduct(product)} aria-label={`مشاهده ${product.name}`}>
          <Photo name={`product-${product.id}`} alt={product.name} className={`${popular ? 'aspect-[4/5]' : 'aspect-[2/3]'} [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.04]`} />
        </button>
        <button aria-label={`علاقه‌مندی: ${product.name}`} aria-pressed={wished} onClick={() => toggleWish(product.id)} className={`${square} absolute start-2 top-2 bg-ivory hover:bg-beige`}><Icon name="heart" filled={wished} /></button>
        {popular && <span className="pointer-events-none absolute end-0 bottom-0 bg-ivory px-2.5 py-1.5 text-xs">محبوب دلبر</span>}
      </div>
      <button className="mt-1 flex min-h-11 items-center text-start text-sm font-semibold hover:underline" onClick={() => openProduct(product)}>{product.name}</button>
      <p className="text-sm">{money(product.price)}</p>
    </article>
  }

  if (!entered) return <main dir="rtl" className="relative isolate min-h-[100svh] overflow-hidden bg-shadow text-ivory" aria-label="کمپین مزون دلبر">
    <div className={`absolute inset-0 -z-20 transition-[transform,opacity] duration-500 ${leaving ? 'scale-[1.035] opacity-0' : 'opacity-100'}`}>
      <Photo name="entry" mobile="entry-mobile" alt="مدل با ترنچ‌کت زیتونی در عمارتی با دیوارهای گچی" className="h-full w-full [&_img]:object-[center_23%]" eager />
    </div>
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(28,24,20,.85),transparent_78%)] md:bg-[linear-gradient(90deg,rgba(28,24,20,.38),rgba(28,24,20,.25)_52%,transparent_78%)]" />
    <div className={`relative grid min-h-[100svh] grid-rows-[auto_1fr_auto] px-8 pt-9 pb-8 transition-opacity duration-400 sm:px-14 sm:pt-12 sm:pb-11 ${leaving ? 'opacity-0' : ''}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-4 border border-ivory/40 sm:inset-7" />
      <header className="grid grid-cols-[1fr_auto_1fr] items-start gap-2">
        <p className="hidden justify-self-start pt-3 text-sm md:block">فصل اول <span className="mx-2 text-ivory/70">/</span> مزون دلبر</p>
        <Logo light className="col-start-2 w-28 md:w-[132px]" />
        <p dir="ltr" lang="en" className="hidden justify-self-end pt-3 text-xs font-semibold tracking-[.27em] md:block">THE CAMPAIGN &nbsp; / &nbsp; 01</p>
      </header>
      <div dir="ltr" className="flex items-end md:items-center md:pl-[9vw] xl:pl-[12vw]">
        <div className="w-full animate-reveal pb-[4vh] text-center md:w-[min(48vw,650px)] md:pb-0 md:text-center">
          <div className="mb-4 flex items-center justify-center gap-3 text-xs font-semibold tracking-[.32em] sm:mb-6" lang="en"><span className="h-px w-6 bg-ivory/65 sm:w-9" /> THE DELBAR EDIT <span className="h-px w-6 bg-ivory/65 sm:w-9" /></div>
          <h1 lang="en" className="font-serif text-[clamp(4.4rem,8.2vw,9.6rem)] font-medium leading-[.79] tracking-[-.045em]">The Quiet<br/><em className="font-normal">Edit.</em></h1>
          <p dir="rtl" className="mt-6 text-sm font-medium sm:mt-8 sm:text-base">ظرافت، در سکوت خود می‌درخشد.</p>
          <button onClick={enter} lang="en" className="mx-auto mt-6 inline-flex min-h-[50px] min-w-[163px] items-center justify-center gap-5 border border-ivory bg-ivory px-6 text-xs font-semibold tracking-[.22em] text-taupe transition-colors hover:bg-shadow hover:text-ivory sm:mt-8">SHOP NOW <span aria-hidden="true" className="text-base leading-none">↗</span></button>
        </div>
      </div>
      <footer className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
        <span className="hidden text-sm md:block">روایتی از سادگی</span>
        <button aria-label="ورود به فروشگاه" onClick={enter} className="col-start-2 grid size-11 place-items-center justify-self-center rounded-full border border-ivory/70 transition-colors hover:bg-ivory hover:text-taupe"><Icon name="down" /></button>
        <span dir="ltr" lang="en" className="hidden justify-self-end text-xs font-semibold tracking-[.24em] md:block">DELBAR MEZON &nbsp; — &nbsp; 01</span>
      </footer>
    </div>
  </main>

  return <div dir="rtl" className="animate-reveal bg-ivory text-taupe">
    <a href="#main-content" onClick={event => { event.preventDefault(); main.current?.focus() }} className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-ivory focus:p-4">رفتن به محتوای اصلی</a>
    <header className="sticky top-0 z-30 border-b border-taupe/20 bg-ivory" onKeyDown={event => {
      if (event.key === 'Escape' && mega) { document.getElementById(`nav-${mega}`)?.focus(); setMega('') }
    }}>
      <div className="grid h-[74px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8 lg:h-[93px] lg:px-[4%]">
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
          {[{ id: 'all', label: 'همه محصولات', image: 8 }, ...categories].map(item =>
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
          <Photo name="story" alt="پرتره‌ای از کالکشن دلبر کنار پرده‌ی روشن" className="aspect-[3/4]" />
        </div>
      </article> : <>
        <section className="relative isolate flex min-h-[570px] items-end overflow-hidden bg-shadow text-ivory md:min-h-[min(690px,76vh)] md:items-center">
          <Photo name="hero" mobile="hero-mobile" alt="مدل با بارانی بژ در میان طاق‌های سنگی" className="absolute inset-0 -z-20 h-full w-full [&_img]:object-[center_44%]" eager />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(28,24,20,.9),transparent_85%)] md:bg-[linear-gradient(270deg,rgba(28,24,20,.55),transparent_81%)]" />
          <div className="w-full px-[7%] pb-12 md:px-[9%] md:pb-0">
            <p lang="en" dir="ltr" className="text-end text-xs font-semibold tracking-[.27em]">DELBAR NO. 01 &nbsp; / &nbsp; THE COLLECTION</p>
            <h1 lang="en" dir="ltr" className="mt-5 text-end font-serif text-[clamp(3.85rem,8.5vw,9rem)] leading-[.8] tracking-[-.045em]">Quiet<br/><em>by Nature</em></h1>
            <p className="mt-6 text-base">خطوطی ساده، رنگ‌هایی گرم، انتخابی ماندگار.</p>
            <a href={hrefShop()} className={`${textLink} mt-4`}>کشف مجموعه <Icon name="left" /></a>
          </div>
        </section>

        <section className={`${wrap} py-16 md:py-26`}>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-taupe/25 pb-6">
            <SectionTitle en="New Arrivals" fa="جدیدترین محصولات" index="01 / JUST IN" />
            <a href={hrefShop('new')} className={textLink}>مشاهده جدیدترین‌ها <Icon name="left" /></a>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-6">{arrivals.map((item, i) => productCard(item, false, i % 2 === 1))}</div>
        </section>

        <section className="bg-beige py-14 md:py-24">
          <div className={`${wrap} grid items-center gap-8 md:grid-cols-[1.05fr_.9fr] md:gap-[9%]`}>
            <figure className="relative md:order-2">
              <Photo name="picks" alt="مدل با بلیزر تیره روی صندلی چوبی در آتلیه" className="aspect-[5/6] max-h-[700px]" />
              <figcaption className="absolute bottom-0 start-0 bg-beige px-3 py-2 text-xs tracking-[.17em]" dir="ltr" lang="en">FIG. 01 — THE SELECTION</figcaption>
            </figure>
            <div className="min-w-0">
              <SectionTitle en="Delbar Picks" fa="پیشنهادات دلبر" index="02 / CURATED BY DELBAR" />
              <p className="mt-5 max-w-sm text-sm leading-8">انتخاب‌هایی برای پوشیدن دوباره و دوباره؛ از اولین لایه تا آخرین جزئیات.</p>
              <div className="mt-8 grid grid-cols-2 gap-4 md:gap-6">{[products[0], products[4]].map(item => productCard(item, false))}</div>
            </div>
          </div>
        </section>

        <section className="relative isolate grid min-h-[640px] items-end overflow-hidden bg-shadow text-ivory md:min-h-[760px]">
          <Photo name="story" alt="مدل در نور پنجره، در کنار پرده‌ی حریر" className="absolute inset-y-0 end-0 -z-20 h-full w-full md:w-[66%] [&_img]:object-[center_27%]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(28,24,20,.95),transparent_94%)] md:bg-[linear-gradient(270deg,#28231e_24%,rgba(40,35,30,.65)_49%,transparent_84%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-4 border border-ivory/45 md:inset-8" />
          <div className={`${wrap} px-4 py-12 md:py-20`}>
            <SectionTitle en="Our Story" fa="داستان دلبر" index="03 / THE DELBAR JOURNAL" />
            <p className="mt-6 max-w-sm text-base leading-8">برای ما، لباس پیش از آن‌که دیده شود، حس می‌شود. دلبر درباره‌ی همین حس است؛ درباره‌ی زنانی که زیبایی را به شیوه‌ی خود تعریف می‌کنند.</p>
            <a href="#story" className={`${textLink} mt-5`}>داستان ما را بخوانید <Icon name="left" /></a>
          </div>
        </section>

        <section className={`${wrap} py-16 md:py-26`}>
          <div className="mb-8 text-center"><SectionTitle en="Best Sellers" fa="پرفروش‌ترین محصولات" index="04 / MOST LOVED" /></div>
          <div className="grid auto-cols-[70%] grid-flow-col gap-4 overflow-x-auto pb-4 snap-x snap-mandatory [&>article]:snap-start sm:auto-cols-[43%] md:grid-flow-row md:grid-cols-4 md:gap-6">{favorites.map(item => productCard(item, true))}</div>
        </section>
      </>}
      {!catalog && <section id="contact" className="scroll-mt-24 bg-beige">
        <div className="grid md:grid-cols-[.82fr_1fr]">
          <Photo name="picks" alt="پرتره‌ای از دفتر مد دلبر" className="aspect-[4/3] md:aspect-auto md:min-h-[520px] [&_img]:object-[center_37%]" />
          <div className="px-[8%] py-14 md:px-[12%] md:py-20">
            <SectionTitle en="Stay Connected" fa="ارتباط با دلبر" index="05 / A NOTE TO DELBAR" />
            <p className="mt-5 text-sm leading-7">برای انتخاب، هماهنگی بازدید یا گپ درباره‌ی استایل، از شما می‌شنویم.</p>
            <dl className="my-6 divide-y divide-taupe/25 border-y border-taupe/25 text-sm">
              <div className="flex items-center justify-between gap-3"><dt>واتس‌اپ</dt><dd><a href={whatsapp} target="_blank" rel="noreferrer" dir="ltr" className="inline-flex min-h-11 items-center hover:underline">09380184440</a></dd></div>
              <div className="flex items-center justify-between gap-3"><dt>اینستاگرام</dt><dd><a href={instagram} target="_blank" rel="noreferrer" dir="ltr" className="inline-flex min-h-11 items-center gap-2 hover:underline"><Icon name="insta" /> @Delbar.mezon</a></dd></div>
              <div className="flex gap-5 py-4 leading-7"><dt className="shrink-0 font-semibold">نشانی</dt><dd>{address}</dd></div>
            </dl>
            <a href={whatsapp} target="_blank" rel="noreferrer" className={solid}>گفت‌وگو در واتس‌اپ <Icon name="left" /></a>
          </div>
        </div>
      </section>}
    </main>

    <footer className="border-t border-taupe/20 bg-ivory pb-22 pt-8 lg:pb-8">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-5`}>
        <a href="#home" className="flex min-h-11 items-center"><Logo className="w-25" /></a>
        <nav aria-label="پیوندهای پایانی" className="flex flex-wrap gap-4 text-sm sm:gap-8">
          <a href={hrefShop()} className="inline-flex min-h-11 items-center hover:underline">فروشگاه</a>
          <a href="#story" className="inline-flex min-h-11 items-center hover:underline">داستان دلبر</a>
          <a href="#contact" className="inline-flex min-h-11 items-center hover:underline">ارتباط با دلبر</a>
        </nav>
        <p className="text-sm">تمام حقوق متعلق به مزون دلبر است.</p>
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
        <p>{money(selected.price)}</p><p className="mt-3 text-sm">رنگ: {selected.color}</p>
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
