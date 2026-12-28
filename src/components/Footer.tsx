import { Link } from 'react-router-dom'
import { categories } from '../data/menu'

export default function Footer() {
  const head = 'display mb-4 text-xl text-butter'
  const link = 'inline-block py-1.5 text-white/80 hover:text-butter'
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Panino Sandwich Co." width={397} height={254} className="w-44 rounded-lg" />
          <p className="mt-5 max-w-xs text-white/70">Order ahead and collect at the Panino counter on campus. No delivery.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className={head}>Explore</h2>
          <ul>
            {[['/', 'Home'], ['/menu', 'Menu'], ['/#about', 'About Us'], ['/checkout', 'Checkout'], ['/track', 'Track Order']].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className={link}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Menu categories">
          <h2 className={head}>Menu</h2>
          <ul>
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/menu?category=${c.id}`} className={link}>{c.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-6 text-white/80">
          <div>
            <h2 className={head}>Pickup</h2>
            <p>Panino counter, college campus.<br />Exact location and hours: to be confirmed.</p>
          </div>
          <div>
            <h2 className={head}>Contact</h2>
            <p>
              Outlet phone: <em>placeholder</em>
              <br />
              Customer care (printed menu): <a className="underline hover:text-butter" href="tel:+918055360360">+91 80553 60360</a>
              <br />
              <a className="underline hover:text-butter" href="https://www.panino.in" target="_blank" rel="noreferrer">www.panino.in</a>
            </p>
          </div>
          <div>
            <h2 className={head}>Social</h2>
            <p>Instagram · Facebook · X · YouTube<br /><em>Account links to be added</em></p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-wrap justify-between gap-2 py-5 text-sm text-white/60">
          <p>© {new Date().getFullYear()} Panino Sandwich Co.</p>
          <p>Frontend prototype. Orders are simulated and not sent to the café. Photos are representative.</p>
        </div>
      </div>
    </footer>
  )
}
