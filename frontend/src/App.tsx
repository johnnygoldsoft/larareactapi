import { useState } from 'react'

type ApiHealth = {
  status: 'ok' | 'error'
  database: 'connected' | 'disconnected'
}

function App() {
  const [health, setHealth] = useState<ApiHealth | null>(null)
  const [checkedAt, setCheckedAt] = useState<Date | null>(null)
  const [loading, setLoading] = useState(false)

  const checkApi = async () => {
    setLoading(true)

    try {
      const apiBaseUrl = import.meta.env.VITE_API_URL ?? ''
      const response = await fetch(`${apiBaseUrl}/api/health`)
      const result = (await response.json()) as ApiHealth
      setHealth(result)
    } catch {
      setHealth({ status: 'error', database: 'disconnected' })
    } finally {
      setCheckedAt(new Date())
      setLoading(false)
    }
  }

  const apiIsReady = health?.status === 'ok'
  const databaseIsReady = health?.database === 'connected'

  return (
    <main className="min-h-screen px-5 py-8 text-ink sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between border-b border-line pb-6">
          <a aria-label="Accueil du projet" className="flex items-center gap-3" href="/">
            <span className="grid size-10 place-items-center rounded-xl bg-ink text-white">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
                <path d="M5 7h14M5 12h9M5 17h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
            <span className="text-sm font-semibold tracking-tight">job starter</span>
          </a>
          <span className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-muted">
            environnement local
          </span>
        </header>

        <section className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <p className="mb-4 text-sm font-medium text-muted">Laravel + React</p>
            <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Votre projet est prêt à démarrer.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted">
              Une base simple pour construire votre application, avec l’API Laravel et MySQL connectés.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                className="rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-white hover:bg-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                onClick={() => void checkApi()}
                type="button"
              >
                {loading ? 'Vérification…' : 'Vérifier la connexion'}
              </button>
              <span aria-live="polite" className="text-sm text-muted">
                {checkedAt ? `Vérifié à ${checkedAt.toLocaleTimeString('fr-FR')}` : 'Vérification à la demande'}
              </span>
            </div>
          </div>

          <section aria-label="État des services" className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <h2 className="text-lg font-semibold tracking-tight">État des services</h2>
                <p className="mt-1 text-sm text-muted">Contrôle de l’API et de la base locale</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${apiIsReady ? 'bg-good-wash text-good' : 'bg-warn-wash text-warn'}`}>
                {loading ? 'vérification' : apiIsReady ? 'opérationnel' : 'à vérifier'}
              </span>
            </div>

            <div className="divide-y divide-line">
              <ServiceRow name="API Laravel" detail="GET /api/health" ready={apiIsReady} checked={health !== null} loading={loading} />
              <ServiceRow name="Base MySQL" detail="Connexion XAMPP" ready={databaseIsReady} checked={health !== null} loading={loading} />
            </div>

            <p className="mt-5 rounded-lg bg-paper px-4 py-3 text-sm leading-6 text-muted">
              {apiIsReady && databaseIsReady
                ? 'L’interface communique avec Laravel et la base de données répond.'
                : health === null
                  ? 'Lancez une vérification pour tester l’API et la base de données.'
                  : 'Démarrez Laravel et vérifiez que MySQL est actif dans le panneau XAMPP.'}
            </p>
          </section>
        </section>

        <section className="border-t border-line pt-8">
          <h2 className="text-sm font-semibold">Technologies configurées</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Laravel 12', 'React', 'TypeScript', 'Tailwind CSS', 'MariaDB / MySQL'].map((technology) => (
              <span key={technology} className="rounded-lg border border-line bg-white px-3 py-2 text-sm text-muted">
                {technology}
              </span>
            ))}
          </div>
        </section>

        <footer className="mt-14 border-t border-line pt-5 text-sm text-muted">
          API locale : <span className="font-medium text-ink">http://127.0.0.1:8010/api</span>
        </footer>
      </div>
    </main>
  )
}

function ServiceRow({
  name,
  detail,
  ready,
  checked,
  loading,
}: {
  name: string
  detail: string
  ready: boolean
  checked: boolean
  loading: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-medium">{name}</p>
        <p className="mt-1 text-xs text-muted">{detail}</p>
      </div>
      <span className={`text-sm font-medium ${loading || !checked ? 'text-muted' : ready ? 'text-good' : 'text-warn'}`}>
        {loading ? 'vérification…' : !checked ? 'à vérifier' : ready ? 'connecté' : 'indisponible'}
      </span>
    </div>
  )
}

export default App
