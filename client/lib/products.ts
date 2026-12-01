export type ProductCategory =
  | 'Packaging'
  | 'Fashion'
  | 'Food'
  | 'Beauty'
  | 'Healthcare'
  | 'Stationery'

export type Product = {
  slug: string
  name: string
  category: ProductCategory
  image: string
  description: string
  printing: string[]
  finishing: string[]
  featured?: boolean
}

export const categories: ProductCategory[] = [
  'Packaging',
  'Fashion',
  'Food',
  'Beauty',
  'Healthcare',
  'Stationery',
]

export const products: Product[] = [
  {
    slug: 'corrugated-boxes',
    name: 'Corrugated Boxes',
    category: 'Packaging',
    image: '/products/updated_products/car.png',
    description:
      'Durable shipping cartons designed for safe handling and premium presentation.',
    printing: ['Offset Printing'],
    finishing: ['Lamination', 'Die Cutting'],
    featured: true,
  },
  {
    slug: 'saree-boxes',
    name: 'Saree Boxes',
    category: 'Fashion',
    image: '/products/updated_products/sareeboxx.png',
    description:
      'Premium packaging built to preserve elegance and create a luxury unboxing experience.',
    printing: ['Offset Print', 'Embossed Graphics', 'Foil Printing'],
    finishing: ['Spot UV', 'Foiling', 'Gloss Finish', 'Matt Finish', 'Pearl Coating'],
    featured: true,
  },
  {
    slug: 'sweet-boxes',
    name: 'Sweet Boxes',
    category: 'Food',
    image: '/products/updated_products/sweetboxes.png',
    description:
      'Beautifully finished boxes for confectionery, gift hampers, and festive packaging.',
    printing: ['Food-safe Inks', 'Offset Print'],
    finishing: ['Gloss Lamination', 'Die Cut Windows', 'Spot UV', 'Foiling', 'Matt Finish'],
    featured: true,
  },
  {
    slug: 'garment-boxes',
    name: 'Garment Boxes',
    category: 'Fashion',
    image: '/products/updated_products/garments.png',
    description:
      'Structured retail boxes that complement premium apparel presentations.',
    printing: ['Branding Print', 'Offset Print'],
    finishing: ['Gloss Lamination', 'Die Cut Windows', 'Spot UV', 'Foiling', 'Matt Finish'],
    featured: true,
  },
  {
    slug: 'cosmetic-boxes',
    name: 'Cosmetic Boxes',
    category: 'Beauty',
    image: '/products/updated_products/cosmetics.png',
    description:
      'High-impact packaging solutions for skincare, cosmetics, and personal care brands.',
    printing: ['Offset', 'UV Print'],
    finishing: ['Gloss Lamination', 'Die Cut Windows', 'Spot UV', 'Foiling', 'Matt Finish'],
    featured: true,
  },
  {
    slug: 'medicine-boxes',
    name: 'Medicine Boxes',
    category: 'Healthcare',
    image: '/products/updated_products/medicine.png',
    description:
      'Compliant and durable packaging for pharmaceutical and healthcare products.',
    printing: ['Precise Labeling', 'High-Resolution Print'],
    finishing: ['Gloss Lamination', 'Die Cut Windows', 'Spot UV', 'Foiling', 'Matt Finish'],
    featured: true,
  },
  {
    slug: 'magazines-and-files',
    name: 'Magazines and Files',
    category: 'Stationery',
    image: '/placeholder.svg',
    description:
      'Professionally printed magazines and presentation files with crisp color, refined paper, and polished finishes.',
    printing: ['Offset Printing', 'Full-Color Printing'],
    finishing: ['Matt Finish', 'Gloss Finish', 'Saddle Stitching'],
    featured: true,
  },
  {
    slug: 'stickers-and-labels',
    name: 'Stickers & Labels',
    category: 'Packaging',
    image: '/placeholder.svg',
    description:
      'Custom printed stickers and labels that bring clear product information and distinctive branding to packaging.',
    printing: ['Offset Printing', 'Full-Color Printing'],
    finishing: ['Die Cutting', 'Gloss Finish', 'Matt Finish'],
    featured: true,
  },
  {
    slug: 'calendars',
    name: 'Calendars',
    category: 'Stationery',
    image: '/placeholder.svg',
    description:
      'Custom calendars printed with clean layouts, vibrant artwork, and durable finishing for everyday use or gifting.',
    printing: ['Offset Printing', 'Full-Color Printing'],
    finishing: ['Matt Finish', 'Gloss Finish', 'Wire-O Binding'],
    featured: true,
  },
  {
    slug: 'food-packaging',
    name: 'Food Packaging',
    category: 'Food',
    image: '/products/updated_products/foodpack.png',
    description:
      'Safe and attractive packaging solutions for snacks, dry foods, and gourmet products.',
    printing: ['Food-Grade Inks', 'Offset Print'],
    finishing: ['Gloss Lamination', 'Die Cut Windows', 'Spot UV', 'Foiling', 'Matt Finish'],
  },
  {
    slug: 'notebook-covers',
    name: 'Notebook Covers',
    category: 'Stationery',
    image: '/products/updated_products/notebook.png',
    description:
      'Premium notebook and diary covers with striking print quality and tactile finishes.',
    printing: ['4-Color Printing', 'UV Coating'],
    finishing: ['UV Coating', 'PVC Lamination', 'Matt Lamination'],
  },
]

export const featuredProducts = products.filter((p) => p.featured)
