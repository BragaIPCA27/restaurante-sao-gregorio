import { useEffect, useState } from 'react'
import { HStack } from '@astryxdesign/core/HStack'
import { StatusDot } from '@astryxdesign/core/StatusDot'
import { Text } from '@astryxdesign/core/Text'
import { estadoAgora } from '../dados'

// Mostra se o restaurante está aberto agora; atualiza-se a cada minuto.
export function EstadoAgora() {
  const [estado, setEstado] = useState(() => estadoAgora())

  useEffect(() => {
    const id = setInterval(() => setEstado(estadoAgora()), 60_000)
    return () => clearInterval(id)
  }, [])

  return (
    <HStack gap={2} vAlign="center">
      <StatusDot
        variant={estado.aberto ? 'success' : 'neutral'}
        label={estado.aberto ? 'Aberto' : 'Fechado'}
      />
      <Text weight="medium">{estado.texto}</Text>
    </HStack>
  )
}
