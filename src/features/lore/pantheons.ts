export const pantheonNames: Record<string, string> = {
  greek: 'Грецький',
  norse: 'Скандинавський',
  egyptian: 'Єгипетський',
}

export const getPantheonName = (slug: string) => pantheonNames[slug] ?? slug
