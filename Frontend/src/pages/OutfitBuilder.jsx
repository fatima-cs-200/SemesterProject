const slots = ['Top', 'Bottom', 'Shoes', 'Accessory']

export default function OutfitBuilder() {
  return (
    <>
      <h1 className="text-4xl font-semibold">Outfit Builder</h1>
      <p className="mt-3 max-w-xl text-ink/70">
        Pick pieces and StyleSync will score how well they work together. This page is the
        layout for the builder. The AI stylist and the trained compatibility model plug in
        during later phases.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {slots.map((slot) => (
          <div
            key={slot}
            className="flex aspect-[3/4] items-center justify-center rounded-sm border border-dashed border-stone-line bg-white/40 text-sm text-ink/40"
          >
            {slot}
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-sm border border-stone-line bg-sand p-5 text-sm text-ink/70">
        Compatibility score: <span className="font-medium text-ink">available after Phase 8</span>
      </div>
    </>
  )
}
