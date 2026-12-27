import { Link } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import { FoodImage, Reveal } from '../components/ui'
import { categories, favouriteIds, getProduct, images } from '../data/menu'

const icons = {
  bag: 'M5 8h14l-1 13H6L5 8Zm4 2V6a3 3 0 0 1 6 0v4',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l4 2',
  counter: 'M3 11h18M5 11v9h14v-9M8 11V8a4 4 0 0 1 8 0v3M12 4V2',
}

const perks: [keyof typeof icons, string][] = [
  ['bag', 'Order ahead'],
  ['clock', 'Choose your pickup time'],
  ['counter', 'Collect at the counter'],
]

const steps = [
  { n: '01', title: 'Pick your food', text: 'Browse the menu and add your favourites.', image: images.sandwich, tone: 'bg-butter text-ink' },
  { n: '02', title: 'Choose your time', text: 'Select a convenient available pickup slot.', image: images.shake, tone: 'bg-emerald text-white' },
  { n: '03', title: 'Grab and go', text: 'Collect your order from the Panino counter.', image: images.panini, tone: 'bg-ink text-white' },
]

const layout: Record<string, string> = {
  sandwiches: 'col-span-2 h-72 lg:col-span-5 lg:row-span-2 lg:h-auto',
  paninis: 'col-span-2 h-64 lg:col-span-7 lg:h-auto',
  coffee: 'h-60 lg:col-span-3 lg:h-auto',
  beverages: 'h-60 lg:col-span-2 lg:h-auto',
  combos: 'col-span-2 h-48 lg:col-span-2 lg:h-auto',
}
const tones: Record<string, string> = {
  sandwiches: 'bg-butter text-ink',
  paninis: 'bg-emerald text-white',
  beverages: 'bg-mist text-ink',
}

export default function Home() {
  const [lead, ...rest] = favouriteIds.map((id) => getProduct(id)!)
  return (
    <>
      <Hero />

      <section className="bg-butter" aria-label="How ordering ahead helps">
        <div className="wrap flex flex-col gap-6 py-7 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="display max-w-md text-3xl sm:text-4xl">Good food is just a few clicks away.</h2>
          <ul className="flex flex-col gap-4 sm:flex-row sm:gap-8">
            {perks.map(([icon, label]) => (
              <li key={label} className="flex items-center gap-3 font-bold">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-emerald text-white">
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={icons[icon]} />
                  </svg>
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-16 sm:py-24" aria-labelledby="craving">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="craving" className="display text-5xl sm:text-7xl lg:text-8xl">What are you<br />craving?</h2>
          <Link to="/menu?category=all" className="font-bold text-emerald underline underline-offset-4">See the full menu</Link>
        </Reveal>
        <Reveal className="grid grid-cols-2 gap-3 lg:auto-rows-[290px] lg:grid-cols-12">
          {categories.slice(0, 5).map((c) => (
            <CategoryCard key={c.id} category={c} className={layout[c.id]} tone={tones[c.id]} />
          ))}
        </Reveal>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {categories.slice(5).map((c) => (
            <li key={c.id}>
              <Link to={`/menu?category=${c.id}`} className="display flex items-center justify-between rounded-xl border-2 border-ink px-5 py-4 text-2xl transition hover:bg-ink hover:text-white">
                {c.label} <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-warm py-16 sm:py-24" aria-labelledby="favourites">
        <div className="wrap">
          <Reveal className="mb-10">
            <h2 id="favourites" className="display text-5xl text-emerald sm:text-7xl lg:text-8xl">The crowd favourites.</h2>
            <p className="mt-3 text-sm text-ink/60">Placeholder picks until real sales data is available.</p>
          </Reveal>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal className="sm:col-span-2 lg:row-span-2">
              <div className="flex h-full flex-col [&_article]:flex-1 [&_article>button]:flex-1 [&_article>button>div]:h-full [&_article>button>div]:min-h-64 [&_article>div]:flex-none">
                <ProductCard product={lead} />
              </div>
            </Reveal>
            {rest.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-16 sm:py-24" aria-labelledby="how">
        <Reveal>
          <h2 id="how" className="display mb-10 text-5xl sm:text-7xl lg:text-8xl">Your break. Sorted.</h2>
        </Reveal>
        <ol className="grid gap-3 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.n} className={i === 1 ? 'md:translate-y-8' : ''}>
              <Reveal delay={i * 0.1} className="h-full">
                <div className={`group flex h-full flex-col overflow-hidden rounded-xl p-6 sm:p-8 ${s.tone}`}>
                  <span className="display text-8xl lg:text-[9rem]">{s.n}</span>
                  <FoodImage src={s.image} alt="" className="my-4 h-40 w-full object-contain drop-shadow-xl transition duration-500 group-hover:rotate-3 group-hover:scale-105" />
                  <h3 className="display text-3xl">{s.title}</h3>
                  <p className="mt-2">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section id="about" className="mt-8 grid bg-mist lg:grid-cols-[1.15fr_1fr]" aria-labelledby="about-title">
        <div className="relative min-h-80 overflow-hidden lg:min-h-[620px]">
          <FoodImage src={images.lifestyle} alt="A grilled cheese sandwich being pulled apart" className="absolute inset-0 size-full object-cover" />
          <span className="display absolute bottom-5 left-5 -rotate-3 bg-butter px-4 py-2 text-2xl">Hot. Grilled. Loaded.</span>
        </div>
        <Reveal className="flex flex-col items-start justify-center gap-6 px-4 py-14 sm:px-12 lg:px-16">
          <h2 id="about-title" className="display text-5xl text-emerald sm:text-7xl">Made for your campus days.</h2>
          <p className="max-w-lg text-lg leading-relaxed">
            Panino Sandwich Co. is your food stop on campus: sandwiches, paninis, coffee, shakes, bowls and desserts, all on an all-vegetarian menu.
          </p>
          <p className="max-w-lg text-lg leading-relaxed">
            Short break between lectures? Order from your phone, pick a time and collect it at the counter.
          </p>
          <Link to="/menu?category=all" className="btn btn-green">Explore the menu</Link>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-emerald text-center text-white" aria-labelledby="cta">
        <FoodImage src={images.sandwich} alt="" className="absolute -left-24 bottom-[-30px] hidden w-96 rotate-6 md:block" />
        <FoodImage src={images.cake} alt="" className="absolute -right-10 top-8 hidden w-72 -rotate-6 md:block" />
        <Reveal className="wrap relative flex flex-col items-center py-20 sm:py-28">
          <h2 id="cta" className="display text-[clamp(3.25rem,12vw,9rem)] text-butter">Your next break<br />is calling.</h2>
          <p className="mt-5 max-w-md text-lg">Don't spend your break waiting in line. Order ahead and enjoy every minute.</p>
          <Link to="/menu" className="btn btn-butter mt-8 px-12">Order Now</Link>
        </Reveal>
      </section>
    </>
  )
}
