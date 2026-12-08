import { Link } from 'react-router-dom'
import { formatPrice } from '../utils/format.js'

export default function ProductCard({ product }) {
  const image = product.images?.[0]
  const outOfStock = product.stock <= 0

  return (
    <Link to={`/product/${product._id}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-sand">
        {image ? (
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-serif text-4xl text-ink/20">
            {product.name?.charAt(0)}
          </div>
        )}
        {outOfStock && (
          <span className="absolute left-2 top-2 rounded-sm bg-ink px-2 py-1 text-xs text-paper">
            Sold out
          </span>
        )}
      </div>
      <div className="mt-3">
        <p className="text-xs uppercase tracking-widest text-ink/50">
          {product.category?.name || 'Fashion'}
        </p>
        <h3 className="mt-1 font-sans text-sm font-medium">{product.name}</h3>
        <p className="mt-1 text-sm text-accent-dark">{formatPrice(product.price)}</p>
      </div>
    </Link>
  )
}
