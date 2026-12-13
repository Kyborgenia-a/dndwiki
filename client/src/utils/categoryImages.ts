// Each category gets an illustration by keywords in its name; new categories fall back to a scroll.
const imageRules: { pattern: RegExp; image: string }[] = [
  { pattern: /klas/i, image: 'classes.svg' },
  { pattern: /ras/i, image: 'races.svg' },
  { pattern: /homebrew|kūryb/i, image: 'homebrew.svg' },
  { pattern: /dm|vedėj/i, image: 'dungeon-master.svg' },
  { pattern: /burt|magij/i, image: 'spells.svg' },
]

export function categoryImage(categoryName: string): string {
  const match = imageRules.find((rule) => rule.pattern.test(categoryName))
  return `/images/categories/${match?.image ?? 'default.svg'}`
}
