import { Link } from 'react-router-dom'
import type { categories } from '../data/menu'
import { FoodImage } from './ui'

export default function CategoryCard({ category, className = '', tone = 'bg-mist text-ink' }: { category: (typeof categories)[number]; className?: string; tone?: string }) {
  const photo = !category.cutout
  return (
    <Link to={`/menu?category=${category.id}`} className={`group relative flex overflow-hidden rounded-xl ${photo ? 'bg-ink text-white' : tone} ${className}`}>
      <FoodImage
        src={category.image}
        alt=""
        className={
          photo
            ? 'absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-110'
            : 'absolute bottom-[4%] right-[4%] h-[68%] w-[88%] object-contain object-right-bottom drop-shadow-[0_18px_16px_rgb(0_0_0/0.28)] transition duration-500 group-hover:-rotate-3 group-hover:scale-110'
        }
      />
      {photo && <span className="absolute inset-0 bg-ink/40 transition group-hover:bg-ink/25" aria-hidden="true" />}
      <span className="relative p-4 sm:p-6">
        <span className="display block text-3xl sm:text-5xl lg:text-4xl xl:text-[2.6rem]">{category.label}</span>
        <span className="mt-1 block text-sm font-medium">{category.blurb}</span>
      </span>
      <span className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-full bg-butter text-xl text-ink transition group-hover:translate-x-1" aria-hidden="true">
        →
      </span>
    </Link>
  )
}
