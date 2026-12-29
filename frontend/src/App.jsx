import { useEffect, useState } from 'react'

const request = async (path = '', options) => {
  const response = await fetch(`/api/entries${path}`, options)
  if (!response.ok) throw new Error(`Błąd ${response.status}`)
  return response.status === 204 ? null : response.json()
}

const App = () => {
  const [entries, setEntries] = useState([])
  const [author, setAuthor] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const run = async (action) => {
    try {
      await action()
      setEntries(await request())
      setError('')
    } catch (e) {
      setError(`Operacja nie powiodła się. ${e.message}`)
    }
  }

  useEffect(() => {
    run(async () => {})
  }, [])

  const add = (event) => {
    event.preventDefault()
    run(async () => {
      await request('', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, message }),
      })
      setMessage('')
    })
  }

  return (
    <main>
      <h1>Księga gości</h1>
      <form onSubmit={add}>
        <p><input placeholder="Imię" required maxLength={40}
          value={author} onChange={(e) => setAuthor(e.target.value)} /></p>
        <p><input placeholder="Wiadomość" required maxLength={200}
          value={message} onChange={(e) => setMessage(e.target.value)} /></p>
        <button>Dodaj wpis</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <ul>
        {entries.map((entry) => (
          <li key={entry._id}>
            <strong>{entry.author}</strong>: {entry.message}{' '}
            <button onClick={() => run(() => request(`/${entry._id}`, { method: 'DELETE' }))}>Usuń</button>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
