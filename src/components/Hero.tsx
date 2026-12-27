import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { images } from '../data/menu'
import { FoodImage } from './ui'

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
})

function Sticker({ children, className }: { children: string; className: string }) {
  return (
    <motion.span
      initial={{ scale: 0, rotate: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.7, type: 'spring', stiffness: 220, damping: 14 }}
      className={`display absolute z-20 whitespace-nowrap px-3 py-2 text-sm shadow-[4px_4px_0_rgb(0_0_0/0.2)] sm:px-4 sm:text-lg ${className}`}
    >
      {children}
    </motion.span>
  )
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-emerald text-white" aria-labelledby="hero-title">
      <div className="wrap relative grid pt-8 lg:min-h-[max(640px,calc(100svh-72px))] lg:content-center lg:py-12">
        <div className="relative z-10 lg:max-w-[58%] lg:self-center">
          <motion.p {...enter(0)} className="mb-4 text-sm font-bold uppercase tracking-[0.12em] sm:tracking-[0.25em]">
            Campus pre-order · Pickup only
          </motion.p>
          <motion.h1 {...enter(0.08)} id="hero-title" className="display text-[clamp(3.5rem,17.5vw,7.5rem)] text-butter lg:text-[clamp(5.5rem,9.6vw,9.75rem)]">
            Your break.
            <br />
            Your rules.
          </motion.h1>
          <motion.p {...enter(0.18)} className="mt-6 max-w-md text-lg leading-relaxed text-white/90">
            Fresh sandwiches, loaded paninis and good coffee. Order ahead and make every campus break count.
          </motion.p>
          <motion.div {...enter(0.26)} className="mt-7 flex flex-wrap gap-3">
            <Link to="/menu" className="btn btn-butter flex-1 px-4 sm:flex-none sm:px-8">Order Now</Link>
            <Link to="/menu?category=all" className="btn btn-outline flex-1 px-4 sm:flex-none sm:px-8">Explore Menu</Link>
          </motion.div>
        </div>

        {/* Food collage: stacked under the copy on phones, bleeding off the right on desktop. */}
        <div className="relative mt-8 aspect-square w-full max-w-xl justify-self-center sm:aspect-[6/5] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[52%] lg:max-w-none">
          <div className="absolute right-[-12%] top-[10%] aspect-square w-[78%] rounded-full bg-warm lg:right-[-14%] lg:top-[12%] lg:w-[88%]" aria-hidden="true" />

          <motion.div {...enter(0.3)} className="absolute left-[2%] top-[2%] w-[46%] rotate-[-7deg] rounded-[22%_38%_22%_38%] bg-butter p-[3%] lg:left-[14%] lg:top-[5%] lg:w-[38%]">
            <FoodImage eager src={images.sandwich} alt="Grilled cheese, corn and jalapeño sandwich" className="w-full" />
          </motion.div>

          <motion.div {...enter(0.4)} className="absolute right-[3%] top-[6%] z-10 w-[25%] lg:right-[6%] lg:top-[9%] lg:w-[23%]">
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
              <FoodImage eager src={images.shake} alt="Chocolate thick shake" className="w-full drop-shadow-2xl" />
            </motion.div>
          </motion.div>

          <motion.div {...enter(0.15)} className="absolute bottom-[8%] left-[-2%] z-10 w-[104%] lg:bottom-[13%] lg:left-[9%] lg:w-[95%]">
            <FoodImage eager src={images.panini} alt="Loaded paneer panini with grill marks" className="w-full -rotate-3 drop-shadow-[0_30px_30px_rgb(0_0_0/0.4)]" />
          </motion.div>

          <Sticker className="left-[1%] top-[47%] -rotate-6 bg-white text-emerald lg:left-[14%] lg:top-[40%]">Made fresh</Sticker>
          <Sticker className="right-[3%] top-[48%] rotate-6 bg-butter text-ink lg:right-[8%]">Campus favourite</Sticker>
          <Sticker className="bottom-[3%] left-[28%] -rotate-3 bg-ink text-white lg:bottom-[7%] lg:left-[36%]">Good food only</Sticker>
        </div>
      </div>
    </section>
  )
}
