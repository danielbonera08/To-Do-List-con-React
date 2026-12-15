import VoceAttivita from './VoceAttivita'

function ListaAttivita({ attivita, onCambiaStato, onCancella }) {
  if (attivita.length === 0) {
    return <p>Non c'è ancora niente da fare.</p>
  }

  return (
    <ul>
      {attivita.map(a => (
        <VoceAttivita
          key={a.id}
          attivita={a}
          onCambiaStato={onCambiaStato}
          onCancella={onCancella}
        />
      ))}
    </ul>
  )
}

export default ListaAttivita