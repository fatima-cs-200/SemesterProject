import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-stone-line bg-sand">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:justify-between">
        <div>
          <p className="font-serif text-xl font-semibold">
            STYLE<span className="text-accent">SYNC</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-ink/60">
            Fashion that coordinates itself. Smart outfits, powered by AI.
          </p>
        </div>
        <div className="flex gap-10 text-sm text-ink/70">
          <div className="flex flex-col gap-2">
            <Link to="/shop" className="hover:text-ink">Shop</Link>
            <Link to="/outfit-builder" className="hover:text-ink">Outfit Builder</Link>
          </div>
        </div>
      </div>
      <p className="border-t border-stone-line py-4 text-center text-xs text-ink/50">
        &copy; {new Date().getFullYear()} StyleSync. All rights reserved.
      </p>
    </footer>
  )
}
