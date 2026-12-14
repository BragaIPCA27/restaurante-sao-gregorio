import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Button } from '@astryxdesign/core/Button'
import { Link } from '@astryxdesign/core/Link'
import { VStack } from '@astryxdesign/core/VStack'
import { HStack } from '@astryxdesign/core/HStack'
import { Grid } from '@astryxdesign/core/Grid'
import { Divider } from '@astryxdesign/core/Divider'
import { Pagina } from '../componentes/Pagina'
import { montar } from '../componentes/montar'
import { horarioDeHoje, restaurante } from '../dados'

const destaques = [
  {
    titulo: 'Cozinha do Minho',
    texto:
      'Comida caseira e pratos da tradição minhota, como o bacalhau à Braga, as espetadas e o naco de carne.',
  },
  {
    titulo: 'Cabrito e leitão por encomenda',
    texto: 'Para uma ocasião especial, o cabrito e o leitão preparam-se por encomenda. Basta ligar antes.',
  },
  {
    titulo: 'Grupos e festas',
    texto:
      'A sala do restaurante recebe jantares de amigos, almoços de família e festas com muita gente.',
  },
]

montar(
  <Pagina atual="inicio">
    <VStack gap={8} paddingBlock={6}>
      <VStack gap={4} maxWidth={680}>
        <Heading level={1} type="display-2" textWrap="balance">
          Comida caseira minhota, na Avenida de São Gregório
        </Heading>
        <Text type="large" as="p" color="secondary" textWrap="pretty">
          À entrada há um café. Depois da porta fica a sala do restaurante, onde se serve
          pequeno-almoço, almoço e jantar, com pratos da cozinha tradicional do Minho e preços
          acessíveis.
        </Text>
        <Text as="p">{horarioDeHoje()}</Text>
        <HStack gap={2} wrap="wrap">
          <Button label="Ver a ementa" variant="primary" size="lg" href="./ementa.html" />
          <Button label={`Ligar ${restaurante.telefone}`} size="lg" href={restaurante.telefoneLink} />
        </HStack>
      </VStack>

      <Divider />

      <Grid columns={{ minWidth: 240 }} gap={6}>
        {destaques.map((d) => (
          <VStack key={d.titulo} gap={2}>
            <Heading level={2}>{d.titulo}</Heading>
            <Text as="p" color="secondary">
              {d.texto}
            </Text>
          </VStack>
        ))}
      </Grid>

      <Divider />

      <Text as="p" color="secondary">
        Classificado com 5,0 em 5 no{' '}
        <Link
          href="https://www.tripadvisor.pt/Restaurant_Review-g189171-d15091146-Reviews-Restaurante_Sao_Gregorio-Braga_Braga_District_Northern_Portugal.html"
          isExternalLink
          newTabLabel="(abre num novo separador)"
        >
          Tripadvisor
        </Link>
        , com 5 avaliações (dezembro de 2026).
      </Text>
    </VStack>
  </Pagina>,
)
