import { useState } from 'react'
import useApi from '../hooks/useApi.js'
import { fetchCategories, fetchProducts } from '../api/products.js'
import ProductGrid from '../components/ProductGrid.jsx'
import { Empty, ErrorMessage, Loading } from '../components/StateMessage.jsx'

const GENDERS = ['All', 'Male', 'Female', 'Unisex']

const SORTS = {
  newest: 'Newest',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
}

const selectClass =
  'rounded-sm border border-stone-line bg-white px-3 py-2 text-sm outline-none focus:border-accent'

export default function Shop() {
  const products = useApi(fetchProducts)
  const categories = useApi(fetchCategories)

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [gender, setGender] = useState('All')
  const [sort, setSort] = useState('newest')

  const list = (products.data?.products ?? [])
    .filter((p) => p.isActive !== false)
    .filter((p) => {
      const q = search.trim().toLowerCase()
      return !q || p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q)
    })
    .filter((p) => category === 'all' || p.category?._id === category)
    .filter((p) => gender === 'All' || p.gender === gender || p.gender === 'Unisex')
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      return new Date(b.createdAt) - new Date(a.createdAt)
    })

  return (
    <>
      <h1 className="text-4xl font-semibold">Shop</h1>

      <div className="mt-8 flex flex-wrap gap-3">
        <input
          type="search"
          placeholder="Search by name or description"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`${selectClass} min-w-56 flex-1`}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectClass}>
          <option value="all">All categories</option>
          {(categories.data?.categories ?? []).map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
        <select value={gender} onChange={(e) => setGender(e.target.value)} className={selectClass}>
          {GENDERS.map((g) => (
            <option key={g} value={g}>
              {g === 'All' ? 'All styles' : g}
            </option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass}>
          {Object.entries(SORTS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-10">
        {products.loading && <Loading />}
        {products.error && <ErrorMessage message={products.error} />}
        {!products.loading && !products.error && list.length === 0 && (
          <Empty>No products match your filters.</Empty>
        )}
        {list.length > 0 && (
          <>
            <p className="mb-6 text-sm text-ink/50">{list.length} items</p>
            <ProductGrid products={list} />
          </>
        )}
      </div>
    </>
  )
}
