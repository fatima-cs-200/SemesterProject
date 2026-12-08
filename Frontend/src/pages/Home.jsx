import { Link } from 'react-router-dom'
import useApi from '../hooks/useApi.js'
import { fetchProducts } from '../api/products.js'
import ProductGrid from '../components/ProductGrid.jsx'
import { Empty, ErrorMessage, Loading } from '../components/StateMessage.jsx'

const steps = [
  {
    title: 'Tell us your style',
    text: 'Share your occasion, colors and budget. Your preferences shape every suggestion.',
  },
  {
    title: 'AI builds the outfit',
    text: 'Our stylist combines real, in-stock pieces into looks that actually work together.',
  },
  {
    title: 'Shop with confidence',
    text: 'Every recommendation comes with a reason, plus alternatives if you want options.',
  },
]

export default function Home() {
  const { data, error, loading } = useApi(fetchProducts)
  const featured = data?.products?.filter((p) => p.isActive !== false).slice(0, 4) ?? []

  return (
    <>
      <section className="grid items-center gap-10 py-10 md:grid-cols-2 md:py-20">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-accent">New season</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">
            Dress in sync with who you are.
          </h1>
          <p className="mt-6 max-w-md text-ink/70">
            StyleSync matches colors, occasions and personal taste to build outfits that
            work together, so you spend less time deciding and more time wearing.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/shop"
              className="rounded-sm bg-ink px-6 py-3 text-sm tracking-wide text-paper transition-colors hover:bg-accent-dark"
            >
              Shop the collection
            </Link>
            <Link
              to="/outfit-builder"
              className="rounded-sm border border-ink px-6 py-3 text-sm tracking-wide transition-colors hover:bg-ink hover:text-paper"
            >
              Try the Outfit Builder
            </Link>
          </div>
        </div>
        <div className="aspect-[4/5] rounded-sm bg-sand">
          <div className="flex h-full items-center justify-center font-serif text-6xl text-ink/10">
            SS
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-3xl font-semibold">Featured</h2>
          <Link to="/shop" className="text-sm text-accent hover:text-accent-dark">
            View all
          </Link>
        </div>
        {loading && <Loading />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && featured.length === 0 && (
          <Empty>No products yet. Add some through the API and they will appear here.</Empty>
        )}
        {featured.length > 0 && <ProductGrid products={featured} />}
      </section>

      <section className="py-16">
        <h2 className="text-center text-3xl font-semibold">How StyleSync works</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="rounded-sm border border-stone-line bg-white/50 p-6">
              <span className="font-serif text-3xl text-accent">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
