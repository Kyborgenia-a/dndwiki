// Reference (wiki) entries are seeded under this system account; the UI shows them as official information.
export const SYSTEM_AUTHOR_NAME = 'dnd_wiki'
export const SYSTEM_AUTHOR_LABEL = 'Oficiali informacija · SRD 5.2'

export function isSystemAuthor(name: string | undefined): boolean {
  return name === SYSTEM_AUTHOR_NAME
}

export function displayAuthorName(name: string): string {
  return isSystemAuthor(name) ? SYSTEM_AUTHOR_LABEL : name
}
