// Informação do restaurante, usada em todas as páginas.
export const restaurante = {
  nome: 'Restaurante São Gregório',
  morada: 'Avenida de São Gregório 73',
  codigoPostal: '4700-247 Braga',
  telefone: '+351 253 693 582',
  telefoneLink: 'tel:+351253693582',
  mapa: 'https://www.openstreetmap.org/search?query=Avenida%20de%20S%C3%A3o%20Greg%C3%B3rio%2073%2C%20Braga',
}

export type PaginaId = 'inicio' | 'ementa' | 'contactos'

export const paginas: { id: PaginaId; nome: string; href: string }[] = [
  { id: 'inicio', nome: 'Início', href: './index.html' },
  { id: 'ementa', nome: 'Ementa', href: './ementa.html' },
  { id: 'contactos', nome: 'Contactos', href: './contactos.html' },
]
