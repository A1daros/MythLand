export const characterTypeNames: Record<string, string> = {
  god: 'Бог',
  goddess: 'Богиня',
  hero: 'Герой',
  heroine: 'Героїня',
}

export const getCharacterTypeName = (slug: string) => characterTypeNames[slug] ?? slug
