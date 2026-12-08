import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import useApi from '../hooks/useApi.js'
import { fetchProduct } from '../api/products.js'
import { formatPrice } from '../utils/format.js'
import { ErrorMessage, Loading } from '../components/StateMessage.jsx'

const chip = (active) =>
  `rounded-sm border px-4 py-2 text-sm transition-colors ${
    active ? 'border-ink bg-ink text-paper' : 'border-stone-line hover:border-ink'
  }`

export default function ProductDetail() {
  const { id } = useParams()
  const { data, error, loading } = useApi(() => fetchProduct(id), [id])

  const [imageIndex, setImageIndex] = useState(0)
  const [size, setSize] = useState('')
  const [color, setColor] = useState('')
  const [notice, setNotice] = useState('')

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  const product = data.product
  const images = product.images ?? []
  const inStock = product.stock > 0

  const handleAdd = () => {
    if (product.sizes?.length && !size) return setNotice('Please choose a size.')
    if (product.colors?.length && !color) return setNotice('Please choose a color.')
    setNotice('Cart and checkout arrive in Phase 5. Your selection is ready.')
  }

  return (
    <>
      <Link to="/shop" className="text-sm text-ink/60 hover:text-ink">
        &larr; Back to shop
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div>
          <div className="aspect-[3/4] overflow-hidden rounded-sm bg-sand">
            {images[imageIndex] ? (
              <img src={images[imageIndex]} alt={product.name} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center font-serif text-7xl text-ink/10">
                {product.name?.charAt(0)}
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setImageIndex(i)}
                  className={`h-20 w-16 overflow-hidden rounded-sm border ${
                    i === imageIndex ? 'border-ink' : 'border-stone-line'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-ink/50">
            {product.category?.name || 'Fashion'} &middot; {product.gender}
          </p>
          <h1 className="mt-2 text-4xl font-semibold">{product.name}</h1>
          <p className="mt-3 text-2xl text-accent-dark">{formatPrice(product.price)}</p>
          <p className="mt-6 text-ink/70">{product.description}</p>

          {product.sizes?.length > 0 && (
            <div className="mt-8">
              <p className="mb-2 text-sm font-medium">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button key={s} type="button" onClick={() => setSize(s)} className={chip(size === s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.colors?.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-sm font-medium">Color</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button key={c} type="button" onClick={() => setColor(c)} className={chip(color === c)}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className={`mt-6 text-sm ${inStock ? 'text-green-700' : 'text-red-600'}`}>
            {inStock ? `${product.stock} in stock` : 'Out of stock'}
          </p>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!inStock}
            className="mt-6 w-full rounded-sm bg-ink px-6 py-3 text-sm tracking-wide text-paper transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:bg-ink/30"
          >
            Add to cart
          </button>
          {notice && <p className="mt-3 text-sm text-ink/60">{notice}</p>}
        </div>
      </div>
    </>
  )
}
