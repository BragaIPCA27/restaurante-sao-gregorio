import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Link } from '@astryxdesign/core/Link'
import { Badge } from '@astryxdesign/core/Badge'
import { VStack } from '@astryxdesign/core/VStack'
import { HStack } from '@astryxdesign/core/HStack'
import { Grid } from '@astryxdesign/core/Grid'
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList'
import { Pagina } from '../componentes/Pagina'
import { montar } from '../componentes/montar'
import { EstadoAgora } from '../componentes/EstadoAgora'
import { horario, restaurante } from '../dados'

const hoje = new Date().getDay()
// A semana começa à segunda-feira, como é habitual em Portugal.
const semana = [...horario.slice(1), horario[0]]

montar(
  <Pagina atual="contactos">
    <VStack gap={8} paddingBlock={6}>
      <VStack gap={3} maxWidth={680}>
        <Heading level={1} type="display-2">
          Contactos
        </Heading>
        <Text type="large" as="p" color="secondary" textWrap="pretty">
          Para reservas, encomendas de cabrito ou leitão e festas de grupo, o mais simples é
          telefonar.
        </Text>
      </VStack>

      <Grid columns={{ minWidth: 300 }} gap={8}>
        <VStack gap={3}>
          <Heading level={2}>Onde estamos</Heading>
          <MetadataList>
            <MetadataListItem label="Morada">
              <Text>
                {restaurante.morada}
                <br />
                {restaurante.codigoPostal}
              </Text>
            </MetadataListItem>
            <MetadataListItem label="Telefone">
              <Link href={restaurante.telefoneLink}>{restaurante.telefone}</Link>
            </MetadataListItem>
            <MetadataListItem label="Mapa">
              <Link href={restaurante.mapa} isExternalLink newTabLabel="(abre num novo separador)">
                Ver no OpenStreetMap
              </Link>
            </MetadataListItem>
          </MetadataList>
        </VStack>

        <VStack gap={3}>
          <Heading level={2}>Horário</Heading>
          <EstadoAgora />
          <MetadataList>
            {semana.map((d) => {
              const eHoje = horario.indexOf(d) === hoje
              return (
                <MetadataListItem key={d.dia} label={d.dia}>
                  <HStack gap={2} vAlign="center">
                    <Text weight={eHoje ? 'semibold' : undefined} hasTabularNumbers>
                      {d.abre ? `${d.abre} – ${d.fecha}` : 'Encerrado'}
                    </Text>
                    {eHoje && <Badge label="Hoje" />}
                  </HStack>
                </MetadataListItem>
              )
            })}
          </MetadataList>
        </VStack>
      </Grid>
    </VStack>
  </Pagina>,
)
