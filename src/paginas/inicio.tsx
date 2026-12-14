import { Heading } from '@astryxdesign/core/Heading'
import { Pagina } from '../componentes/Pagina'
import { montar } from '../componentes/montar'

montar(
  <Pagina atual="inicio">
    <Heading level={1}>Início</Heading>
  </Pagina>,
)
