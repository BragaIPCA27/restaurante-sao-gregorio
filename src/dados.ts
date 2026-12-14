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

function minutos(hora: string): number {
  const [h, m] = hora.split(':').map(Number)
  return h * 60 + m
}

// Diz se o restaurante está aberto neste momento e quando abre ou fecha.
export function estadoAgora(agora = new Date()): { aberto: boolean; texto: string } {
  const dia = agora.getDay()
  const atual = agora.getHours() * 60 + agora.getMinutes()
  const hoje = horario[dia]

  if (hoje.abre && hoje.fecha) {
    if (atual < minutos(hoje.abre)) return { aberto: false, texto: `Fechado · abre hoje às ${hoje.abre}` }
    if (atual < minutos(hoje.fecha)) return { aberto: true, texto: `Aberto agora · fecha às ${hoje.fecha}` }
  }

  // Procura o próximo dia com horário de abertura.
  for (let i = 1; i <= 7; i++) {
    const proximo = horario[(dia + i) % 7]
    if (proximo.abre) {
      const quando = i === 1 ? 'amanhã' : proximo.dia.toLowerCase()
      return { aberto: false, texto: `Fechado · abre ${quando} às ${proximo.abre}` }
    }
  }
  return { aberto: false, texto: 'Fechado' }
}

export type PaginaId = 'inicio' | 'ementa' | 'contactos'

export const paginas: { id: PaginaId; nome: string; href: string }[] = [
  { id: 'inicio', nome: 'Início', href: './index.html' },
  { id: 'ementa', nome: 'Ementa', href: './ementa.html' },
  { id: 'contactos', nome: 'Contactos', href: './contactos.html' },
]
