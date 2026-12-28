/**
 * Central menu file. Edit this to change items, prices or photos.
 *
 * Names and prices are transcribed from the printed Panino menu boards.
 * Descriptions are short placeholder copy. Combos are SAMPLES (not on the printed menu).
 * `jain` marks the items listed under "Jain Menu Items".
 */

export type CategoryId =
  | 'sandwiches'
  | 'paninis'
  | 'coffee'
  | 'beverages'
  | 'combos'
  | 'bites'
  | 'bowls'
  | 'desserts'

export interface OptionGroup {
  name: string
  choices: { label: string; extra: number }[]
}

export interface Product {
  id: string
  name: string
  price: number
  category: CategoryId
  group: string
  description: string
  image: string
  /** true for transparent cutouts, which sit on a coloured panel instead of filling it */
  cutout: boolean
  veg: boolean
  jain?: boolean
  sample?: boolean
  /** Add only options the counter really offers; the product view renders them automatically. */
  options?: OptionGroup[]
}

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`

export const images = {
  panini: `${import.meta.env.BASE_URL}images/panini.webp`,
  sandwich: `${import.meta.env.BASE_URL}images/sandwich.webp`,
  shake: `${import.meta.env.BASE_URL}images/shake.webp`,
  cake: `${import.meta.env.BASE_URL}images/cake.webp`,
  hotCoffee: unsplash('1541167760496-1628856ab772'),
  icedCoffee: unsplash('1461023058943-07fcbe16d735'),
  coldBrew: unsplash('1517701550927-30cf4ba1dba5'),
  frappe: unsplash('1637178035575-b0dcbd28a09b'),
  creamy: unsplash('1696487773677-c0c8061fe3d2'),
  fries: unsplash('1518013431117-eb1465fa5752'),
  periFries: unsplash('1630384060421-cb20d0e0649d'),
  toast: unsplash('1761344788266-5f6957aeea33'),
  curryBowl: unsplash('1631452180539-96aca7d48617'),
  riceBowl: unsplash('1751618646882-4221d5e3b1c2'),
  cheesecake: unsplash('1524351199678-941a58a3df50'),
  blueberryCake: unsplash('1567171466295-4afa63d45416'),
  lifestyle: unsplash('1639744093483-86714cd62a3b'),
}

export const categories: { id: CategoryId; label: string; blurb: string; image: string; cutout: boolean }[] = [
  { id: 'sandwiches', label: 'Sandwiches', blurb: 'Grilled and stacked', image: images.sandwich, cutout: true },
  { id: 'paninis', label: 'Paninis', blurb: 'Long, loaded, pressed', image: images.panini, cutout: true },
  { id: 'coffee', label: 'Coffee', blurb: 'Hot, iced and cold brew', image: images.hotCoffee, cutout: false },
  { id: 'beverages', label: 'Beverages', blurb: 'Thick shakes and frappes', image: images.shake, cutout: true },
  { id: 'combos', label: 'Combos', blurb: 'Sample pairings', image: images.toast, cutout: false },
  { id: 'bites', label: 'Quick Bites', blurb: 'Sliders, toast, fries', image: images.fries, cutout: false },
  { id: 'bowls', label: 'Rice Bowls', blurb: 'A proper lunch break', image: images.curryBowl, cutout: false },
  { id: 'desserts', label: 'Desserts', blurb: 'Something sweet', image: images.cake, cutout: true },
]

export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)!.label

type Extra = Partial<Pick<Product, 'image' | 'jain' | 'sample' | 'description' | 'id'>>
type Row = [name: string, price: number, extra?: Extra]

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function section(category: CategoryId, group: string, image: string, description: string, rows: Row[]): Product[] {
  return rows.map(([name, price, extra]) => {
    const src = extra?.image ?? image
    return {
      id: slug(`${group}-${name}`),
      name,
      price,
      category,
      group,
      description,
      veg: true,
      ...extra,
      image: src,
      cutout: src.startsWith('/'),
    }
  })
}

export const products: Product[] = [
  ...section('sandwiches', 'Grilled Sandwiches', images.sandwich, 'A grilled, triple-stacked Panino sandwich.', [
    ['Cheese Corn Jalapeno', 149, { description: 'Grilled sandwich with cheese, sweet corn and jalapeño.' }],
    ['Crispy Bite', 169],
    ['Nawab Kebab', 169, { description: 'Grilled sandwich with a kebab-style filling.' }],
    ['Chilli Paneer', 179, { description: 'Grilled sandwich with chilli paneer.' }],
    ['Cheese Corn Jalapeno (Jain)', 159, { jain: true, description: 'The Jain version of the cheese, corn and jalapeño sandwich.' }],
  ]),
  ...section('paninis', 'Panini Grilled Sandwiches', images.panini, 'A long panini roll, loaded and grill-pressed.', [
    ['Cheese Burst Shikampuri', 189, { description: 'Grill-pressed panini with a cheesy shikampuri filling.' }],
    ['Aloo Tikki', 179, { description: 'Grill-pressed panini with aloo tikki.' }],
    ['Tandoori Paneer Panini', 179, { jain: true, description: 'Grill-pressed panini with tandoori paneer. Listed on the Jain menu.' }],
  ]),
  ...section('coffee', 'Hot Coffee', images.hotCoffee, 'Served hot.', [
    ['Espresso', 79],
    ['Americano', 109],
    ['Aerocano', 119],
    ['Latte', 119],
    ['Cappuccino', 119],
    ['Spanish Latte', 129],
    ['Mocha', 129],
    ['Dark Chocolate Mocha', 129],
  ]),
  ...section('coffee', 'Cold Coffee (Espresso Based)', images.icedCoffee, 'Espresso based, served cold.', [
    ['Iced Espresso', 89],
    ['Iced Americano', 119],
    ['Iced Aerocano', 119],
    ['Lemon Shakerato', 129],
    ['Iced Latte', 129],
    ['Iced Cappuccino', 129],
    ['Spanish Iced Latte', 139],
    ['Iced Mocha', 149],
    ['Iced Dark Choco Mocha', 149],
    ['Affogato', 139],
    ['Orange Espresso', 139],
    ['Cran Espresso', 139],
    ['Espresso Tonic', 159],
    ['Espresso Ginger Ale', 159],
  ]),
  ...section('coffee', 'Cold Brews', images.coldBrew, 'Cold brew coffee.', [
    ['Straight Up', 119],
    ['Vietnamese', 139],
    ['Cran', 149],
    ['Tonic', 149],
    ['Ginger Ale', 149],
  ]),
  ...section('coffee', 'Creamy Cold Coffee', images.creamy, 'Creamy, blended cold coffee.', [
    ['Classic', 179],
    ['Orange', 179],
    ['Hazelnut', 189],
    ['Tender Coconut & Strawberry', 179],
    ['Biscoff', 189],
    ['Blueberry', 179],
  ]),
  ...section('beverages', 'Thick Shakes', images.shake, 'A thick, chilled shake.', [
    ['Oreo', 139],
    ['Dark Choco Velvet', 139],
  ]),
  ...section('beverages', 'Frappes', images.frappe, 'A blended, iced frappe.', [
    ['OG', 159],
    ['Hazelnut', 169],
    ['Death by Chocolate', 169],
    ['Caramel', 169],
  ]),
  ...section('bites', 'Sliders', images.panini, 'A small slider for a short break.', [
    ['Paneer BBQ', 89],
    ['Korean Chilli Bite', 89],
  ]),
  ...section('bites', 'Sides', images.fries, 'On the side.', [
    ['Garlic Toastie', 79, { image: images.toast }],
    ['Fries - Salted', 79],
    ['Fries - Peri Peri', 109, { image: images.periFries }],
  ]),
  ...section('bowls', 'Rice Bowls', images.curryBowl, 'A rice bowl.', [
    ['Panino Pindi Chole', 169],
    ['Thai Chilli Mushroom', 169, { image: images.riceBowl }],
    ['Paneer Butter Masala Rice Bowl', 149, { jain: true }],
  ]),
  ...section('desserts', 'Desserts', images.cake, 'A sweet finish.', [
    ['Brookie', 89],
    ['Classic Cheesecake', 109, { image: images.cheesecake }],
    ['Blueberry Cheesecake', 109, { image: images.blueberryCake }],
    ['Kit Kat Cheesecake', 109, { image: images.cheesecake }],
    ['Chocolate Orange Cake', 119],
    ['Tiramisu', 79],
    ['Chocolate Hazelnut Mousse', 79],
  ]),
  // SAMPLE combos: priced as the plain sum of their items (no discount is promised).
  ...section('combos', 'Sample Combos', images.sandwich, '', [
    ['Sample Combo A', 288, { sample: true, description: 'Cheese Corn Jalapeno sandwich + Dark Choco Velvet shake.' }],
    ['Sample Combo B', 298, { sample: true, image: images.panini, description: 'Aloo Tikki panini + Cappuccino.' }],
    ['Sample Combo C', 158, { sample: true, image: images.toast, description: 'Garlic Toastie + Fries (Salted).' }],
  ]),
]

export const getProduct = (id: string) => products.find((p) => p.id === id)

export const favouriteIds = [
  'panini-grilled-sandwiches-cheese-burst-shikampuri',
  'grilled-sandwiches-cheese-corn-jalapeno',
  'thick-shakes-dark-choco-velvet',
  'desserts-chocolate-orange-cake',
  'hot-coffee-cappuccino',
]
