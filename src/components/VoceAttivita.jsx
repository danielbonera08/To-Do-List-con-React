function VoceAttivita({ attivita, onCambiaStato, onCancella }) {
  return (
    <li className={attivita.fatta ? 'fatto' : ''}>
      <span
        className="titolo"
        onClick={() => onCambiaStato(attivita.id)}
      >
        {attivita.testo}
      </span>
      <button
        className="elimina"
        onClick={() => onCancella(attivita.id)}
      >
        ✖
      </button>
    </li>
  )
}

export default VoceAttivita