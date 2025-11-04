import { useState } from 'react'
import './App.css'

function App() {
  const [fact, setFact] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchRandomFact = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch(
        'https://uselessfacts.jsph.pl/random.json?language=en'
      )

      if (!response.ok) {
        throw new Error('Unable to fetch a fact right now.')
      }

      const data = await response.json()
      setFact(data?.text ?? 'No fact available. Try again!')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setFact('')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="hero">
        <h1>Random Fact Generator</h1>
        <p>Tap the button to learn something new.</p>
      </header>

      <main className="content">
        <button
          className="fact-button"
          onClick={fetchRandomFact}
          disabled={loading}
        >
          {loading ? 'Fetching a fact...' : 'Show me a fact'}
        </button>

        <section className="fact-card" aria-live="polite">
          {error && <p className="error">{error}</p>}
          {!error && fact && <p className="fact-text">{fact}</p>}
          {!error && !fact && (
            <p className="placeholder">
              Click the button to fetch a random fact.
            </p>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
