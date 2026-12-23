/** Shared button recipes: one gold primary everywhere, with a Deep Pine arrow chip. Use with `<CtaArrow />` inside. */
export const ctaBase =
  'group/cta inline-flex cursor-pointer items-center gap-2 rounded-full font-semibold transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-colors motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100'

/** Primary: Champagne Gold fill, Deep Pine text; eases to the lighter gold on hover. Used for every booking button. */
export const ctaGold = 'bg-gold text-forest hover:bg-gold-hover hover:text-forest active:bg-gold-hover'

/** Secondary: thin gold outline on dark surfaces; fills with gold on hover. */
export const ctaOutline = 'border border-gold/60 text-mist hover:border-gold-hover hover:bg-gold-hover hover:text-forest'
