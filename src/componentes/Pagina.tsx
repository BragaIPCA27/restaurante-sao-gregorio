import type { ReactNode } from 'react'
import { AppShell } from '@astryxdesign/core/AppShell'
import { Layout, LayoutContent, LayoutFooter } from '@astryxdesign/core/Layout'
import { TopNav, TopNavHeading, TopNavItem } from '@astryxdesign/core/TopNav'
import { VStack } from '@astryxdesign/core/VStack'
import { Text } from '@astryxdesign/core/Text'
import { Link } from '@astryxdesign/core/Link'
import { paginas, restaurante, type PaginaId } from '../dados'

type Props = {
  atual: PaginaId
  children: ReactNode
}

// Estrutura comum às três páginas: cabeçalho com navegação, conteúdo e rodapé.
export function Pagina({ atual, children }: Props) {
  const navegacao = (
    <TopNav
      label="Navegação principal"
      heading={<TopNavHeading heading={restaurante.nome} headingHref="./index.html" />}
      endContent={paginas.map((p) => (
        <TopNavItem key={p.id} label={p.nome} href={p.href} isSelected={p.id === atual} />
      ))}
    />
  )

  const rodape = (
    <LayoutFooter hasDivider>
      <VStack gap={1}>
        <Text type="supporting">
          {restaurante.nome} · {restaurante.morada}, {restaurante.codigoPostal} ·{' '}
          <Link href={restaurante.telefoneLink}>{restaurante.telefone}</Link>
        </Text>
        <Text type="supporting">Projeto académico. Este não é o site oficial do restaurante.</Text>
      </VStack>
    </LayoutFooter>
  )

  return (
    <AppShell height="auto" topNav={navegacao}>
      <Layout
        height="auto"
        contentWidth={1080}
        content={<LayoutContent isScrollable={false}>{children}</LayoutContent>}
        footer={rodape}
      />
    </AppShell>
  )
}
