import { useState } from 'react'

function CampoAggiunta({ onCrea }) {
  const [valore, setValore] = useState('')

  function gestisciInvio(evento) {
    evento.preventDefault()
    const pulito = valore.trim()
    if (pulito === '') return
    onCrea(pulito)
    setValore('')
  }

  return (
    <form onSubmit={gestisciInvio}>
      <input
        type="text"
        value={valore}
        onChange={e => setValore(e.target.value)}
        placeholder="Aggiungi un'attività..."
      />
      <button type="submit">Aggiungi</button>
    </form>
  )
}

export default CampoAggiunta