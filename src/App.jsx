import { useState } from 'react'
import CampoAggiunta from './components/CampoAggiunta'
import ListaAttivita from './components/ListaAttivita'
import Contatore from './components/Contatore'

const CHIAVE_SALVATAGGIO = 'attivita-salvate'

function recuperaAttivita() {
  const dati = localStorage.getItem(CHIAVE_SALVATAGGIO)
  if (dati === null) return []
  return JSON.parse(dati)
}

function App() {
  const [attivita, setAttivita] = useState(recuperaAttivita)

  function salvaEAggiorna(nuoveAttivita) {
    setAttivita(nuoveAttivita)
    localStorage.setItem(CHIAVE_SALVATAGGIO, JSON.stringify(nuoveAttivita))
  }

  function creaAttivita(testo) {
    const nuova = { id: Date.now(), testo, fatta: false }
    salvaEAggiorna([...attivita, nuova])
  }

  function cambiaStato(id) {
    salvaEAggiorna(
      attivita.map(a =>
        a.id === id ? { ...a, fatta: !a.fatta } : a
      )
    )
  }

  function cancella(id) {
    salvaEAggiorna(attivita.filter(a => a.id !== id))
  }

  return (
    <main>
      <h1>Attività da fare</h1>
      <CampoAggiunta onCrea={creaAttivita} />
      <ListaAttivita
        attivita={attivita}
        onCambiaStato={cambiaStato}
        onCancella={cancella}
      />
      <Contatore totale={attivita.length} fatte={attivita.filter(a => a.fatta).length} />
    </main>
  )
}

export default App