function Contatore({ totale, fatte }) {
  return (
    <p className="contatore">
      Hai <b>{totale}</b> attività, ne hai già completate <b>{fatte}</b>.
    </p>
  )
}

export default Contatore