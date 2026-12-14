import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main style={{ padding: 32 }}>
      <h1>Site</h1>
      <Button
        label={`Clicked ${count} times`}
        variant="primary"
        clickAction={() => setCount((c) => c + 1)}
      />
    </main>
  )
}

export default App
