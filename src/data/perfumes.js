import perfumesJson from './perfumes.json'

const normalize = (value) =>
  String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const imageSlug = (perfume) => `${normalize(perfume.marca)}-${normalize(perfume.nombre)}`

// Images are served from /public using the pattern: marca-nombreperfume.<ext>
// Example: "Afnan" + "9PM" => /afnan-9pm.jpg
export const resolvePerfumeImage = (perfume) => `/${imageSlug(perfume)}.jpg`

export const perfumes = perfumesJson.map((perfume) => ({
  ...perfume,
  imagen: resolvePerfumeImage(perfume),
}))
