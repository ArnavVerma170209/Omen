const defaultCoverGradients = [
  "linear-gradient(135deg, #0b2230 0%, #123a4a 48%, #111827 100%)",
  "linear-gradient(135deg, #10251f 0%, #14532d 48%, #111827 100%)",
  "linear-gradient(135deg, #1a1b32 0%, #37306a 48%, #101827 100%)",
  "linear-gradient(135deg, #251923 0%, #603348 48%, #171621 100%)",
  "linear-gradient(135deg, #282117 0%, #60452b 48%, #17191c 100%)",
  "linear-gradient(135deg, #0d2830 0%, #155e75 48%, #111827 100%)",
  "linear-gradient(135deg, #211d30 0%, #503b69 48%, #171624 100%)",
  "linear-gradient(135deg, #11262a 0%, #1f4d45 48%, #121b22 100%)",
] as const

export function getDefaultFormCover(seed: string) {
  let hash = 0

  for (const character of seed) {
    hash = (Math.imul(hash, 31) + character.charCodeAt(0)) >>> 0
  }

  return defaultCoverGradients[hash % defaultCoverGradients.length]
}
