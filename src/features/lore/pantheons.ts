export const pantheonNames: Record<string, string> = {
  greek: 'Грецький',
  norse: 'Скандинавський',
  egyptian: 'Єгипетський',
}

export const pantheonRegions: Record<string, string> = {
  greek: 'Греція',
  norse: 'Скандинавія',
  egyptian: 'Єгипет',
}

export const getPantheonName = (slug: string) => pantheonNames[slug] ?? slug

export const getPantheonRegion = (slug: string) => pantheonRegions[slug] ?? slug
