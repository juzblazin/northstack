let k = 0
const key = () => `k${k++}`

export const p = (text: string) => ({
  _type: 'block' as const, _key: key(), style: 'normal', markDefs: [],
  children: [{ _type: 'span' as const, _key: key(), text, marks: [] }],
})
export const h2 = (text: string) => ({ ...p(text), style: 'h2' })
export const li = (text: string, listItem: 'bullet' | 'number' = 'bullet') => ({
  ...p(text), listItem, level: 1,
})
export const callout = (body: string, tone: 'info' | 'warn' | 'tip' = 'info', title?: string) => ({
  _type: 'callout' as const, _key: key(), tone, title, body,
})
export const table = (columns: string[], rows: string[][]) => ({
  _type: 'comparisonTable' as const, _key: key(), columns, rows,
})
export const cta = (heading: string, body: string, buttonLabel: string, href: string) => ({
  _type: 'cta' as const, _key: key(), heading, body, buttonLabel, href,
})
