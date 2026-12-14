// Informação do restaurante, usada em todas as páginas.
export const restaurante = {
  nome: 'Restaurante São Gregório',
  morada: 'Avenida de São Gregório 73',
  codigoPostal: '4700-247 Braga',
  telefone: '+351 253 693 582',
  telefoneLink: 'tel:+351253693582',
  mapa: 'https://www.openstreetmap.org/search?query=Avenida%20de%20S%C3%A3o%20Greg%C3%B3rio%2073%2C%20Braga',
}

// Horário semanal. O índice segue Date.getDay(): 0 = domingo.
export const horario: { dia: string; abre?: string; fecha?: string }[] = [
  { dia: 'Domingo', abre: '9:00', fecha: '15:30' },
  { dia: 'Segunda-feira', abre: '9:00', fecha: '22:30' },
  { dia: 'Terça-feira', abre: '9:00', fecha: '22:30' },
  { dia: 'Quarta-feira' },
  { dia: 'Quinta-feira', abre: '9:00', fecha: '22:30' },
  { dia: 'Sexta-feira', abre: '9:00', fecha: '22:30' },
  { dia: 'Sábado', abre: '9:00', fecha: '22:30' },
]

// Frase curta sobre o horário de hoje, a partir da hora local de quem visita.
export function horarioDeHoje(agora = new Date()): string {
  const hoje = horario[agora.getDay()]
  if (!hoje.abre || !hoje.fecha) return 'Hoje, quarta-feira, está encerrado.'
  return `Hoje está aberto das ${hoje.abre} às ${hoje.fecha}.`
}

export type PaginaId = 'inicio' | 'ementa' | 'contactos'

export const paginas: { id: PaginaId; nome: string; href: string }[] = [
  { id: 'inicio', nome: 'Início', href: './index.html' },
  { id: 'ementa', nome: 'Ementa', href: './ementa.html' },
  { id: 'contactos', nome: 'Contactos', href: './contactos.html' },
]
