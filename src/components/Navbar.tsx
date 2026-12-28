import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/#about', label: 'About Us' },
  { to: '/track', label: 'Track Order' },
]

export default function Navbar() {
  const { count, setOpen } = useCart()
  const [menu, setMenu] = useState(false)
  const { pathname, hash, key } = useLocation()
  useEffect(() => setMenu(false), [key])
  const active = (to: string) => to === pathname + hash || (to === pathname && !hash)

  return (
    <header className="sticky top-0 z-40 border-b border-mist bg-white">
      <nav className="wrap grid h-[72px] grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]" aria-label="Main">
        <Link to="/" className="justify-self-start" aria-label="Panino Sandwich Co. home">
          <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Panino Sandwich Co." width={397} height={254} className="h-14 w-auto rounded-md" />
        </Link>
        <ul className="hidden gap-9 lg:flex">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                aria-current={active(l.to) ? 'page' : undefined}
                className="display relative py-2 text-lg after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:bg-emerald after:transition-transform hover:text-emerald hover:after:scale-x-100 aria-[current]:text-emerald aria-[current]:after:scale-x-100"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 justify-self-end">
          <Link to="/menu" className="btn btn-green hidden sm:inline-flex">
            Order Now
          </Link>
          <button type="button" onClick={() => setOpen(true)} className="relative grid size-12 place-items-center rounded-lg hover:bg-mist" aria-label={`Open cart, ${count} items`}>
            <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 8h14l-1 13H6L5 8Z" />
              <path d="M9 10V6a3 3 0 0 1 6 0v4" />
            </svg>
            {count > 0 && (
              <motion.span key={count} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-butter px-1 text-xs font-bold">
                {count}
              </motion.span>
            )}
          </button>
          <button type="button" className="grid size-12 place-items-center rounded-lg hover:bg-mist lg:hidden" aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(!menu)}>
            <span className="relative block h-4 w-6" aria-hidden="true">
              <span className={`absolute left-0 h-0.5 w-6 bg-ink transition-all ${menu ? 'top-[7px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-[7px] h-0.5 w-6 bg-ink transition-opacity ${menu ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 h-0.5 w-6 bg-ink transition-all ${menu ? 'top-[7px] -rotate-45' : 'top-[14px]'}`} />
            </span>
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {menu && (
          <motion.div id="mobile-menu" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="absolute inset-x-0 top-full overflow-hidden bg-emerald text-white lg:hidden">
            <ul className="wrap py-4">
              {links.map((l, i) => (
                <motion.li key={l.to} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <Link to={l.to} onClick={() => setMenu(false)} className="display block border-b border-white/20 py-4 text-4xl">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
              <li className="pt-5">
                <Link to="/menu" onClick={() => setMenu(false)} className="btn btn-butter w-full">
                  Order Now
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
