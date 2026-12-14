import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Button } from '@astryxdesign/core/Button'
import { VStack } from '@astryxdesign/core/VStack'
import { Grid } from '@astryxdesign/core/Grid'
import { List, ListItem } from '@astryxdesign/core/List'
import { Pagina } from '../componentes/Pagina'
import { montar } from '../componentes/montar'
import { restaurante } from '../dados'

type Grupo = {
  titulo: string
  nota?: string
  pratos: { nome: string; descricao: string }[]
}

const grupos: Grupo[] = [
  {
    titulo: 'Pratos da casa',
    pratos: [
      { nome: 'Bacalhau à Braga', descricao: 'O prato que leva o nome da cidade.' },
      { nome: 'Bacalhau no forno', descricao: 'Bacalhau assado no forno.' },
      { nome: 'Espetadas', descricao: 'Carne grelhada no espeto.' },
      { nome: 'Naco de carne', descricao: 'Um pedaço alto de carne de vaca, grelhado.' },
    ],
  },
  {
    titulo: 'Por encomenda',
    nota: 'Encomende com antecedência, por telefone.',
    pratos: [
      { nome: 'Cabrito', descricao: 'Cabrito assado, da tradição minhota.' },
      { nome: 'Leitão', descricao: 'Leitão assado.' },
    ],
  },
  {
    titulo: 'Sobremesa',
    pratos: [{ nome: 'Folhado de pêssego', descricao: 'Massa folhada com pêssego.' }],
  },
]

montar(
  <Pagina atual="ementa">
    <VStack gap={8} paddingBlock={6}>
      <VStack gap={3} maxWidth={680}>
        <Heading level={1} type="display-2">
          Ementa
        </Heading>
        <Text type="large" as="p" color="secondary" textWrap="pretty">
          Cozinha tradicional minhota. Ao almoço há também o prato do dia. A ementa pode variar
          e os preços não estão publicados, por isso confirme por telefone.
        </Text>
      </VStack>

      <Grid columns={{ minWidth: 280 }} gap={8}>
        {grupos.map((g) => (
          <VStack key={g.titulo} gap={2}>
            <Heading level={2}>{g.titulo}</Heading>
            {g.nota && (
              <Text as="p" type="supporting">
                {g.nota}
              </Text>
            )}
            <List hasDividers edge="flush">
              {g.pratos.map((p) => (
                <ListItem
                  key={p.nome}
                  label={p.nome}
                  description={<Text type="supporting">{p.descricao}</Text>}
                />
              ))}
            </List>
          </VStack>
        ))}
      </Grid>

      <VStack gap={3} hAlign="start">
        <Text as="p">Para encomendas e reservas de grupo:</Text>
        <Button
          label={`Ligar ${restaurante.telefone}`}
          variant="primary"
          size="lg"
          href={restaurante.telefoneLink}
        />
      </VStack>
    </VStack>
  </Pagina>,
)
