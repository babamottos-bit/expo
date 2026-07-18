const areas = [
  {
    title: 'packages/',
    description: 'The Expo SDK modules (expo-camera, expo-av, expo-router, and more).',
  },
  {
    title: 'apps/',
    description: 'Test and development apps, including bare-expo and native-component-list.',
  },
  {
    title: 'docs/',
    description: 'The docs.expo.dev website, built with Next.js.',
  },
  {
    title: 'tools/',
    description: 'Internal tooling (expotools) used to develop and maintain the monorepo.',
  },
]

export default function HomePage() {
  return (
    <main
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '2rem 1.25rem',
        gap: '2rem',
      }}
    >
      <header style={{ textAlign: 'center', maxWidth: '36rem' }}>
        <p
          style={{
            display: 'inline-block',
            fontSize: '0.75rem',
            fontFamily: 'var(--font-mono), monospace',
            color: 'var(--muted)',
            border: '1px solid var(--border)',
            borderRadius: '9999px',
            padding: '0.25rem 0.75rem',
            marginBottom: '1rem',
          }}
        >
          expo/expo
        </p>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem', textWrap: 'balance' }}>
          Expo Monorepo
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.95rem', textWrap: 'pretty' }}>
          This repository contains the Expo SDK for React Native. It is not a web application, so this
          placeholder page keeps the preview running while you work with the codebase.
        </p>
      </header>

      <section
        aria-label="Repository structure"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          width: '100%',
          maxWidth: '28rem',
        }}
      >
        {areas.map((area) => (
          <article
            key={area.title}
            style={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '0.75rem',
              padding: '1rem 1.25rem',
            }}
          >
            <h2
              style={{
                fontSize: '0.9rem',
                fontFamily: 'var(--font-mono), monospace',
                color: 'var(--accent-foreground)',
                marginBottom: '0.25rem',
              }}
            >
              {area.title}
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>{area.description}</p>
          </article>
        ))}
      </section>

      <footer style={{ textAlign: 'center' }}>
        <a
          href="https://docs.expo.dev"
          target="_blank"
          rel="noreferrer"
          style={{
            display: 'inline-block',
            backgroundColor: 'var(--accent)',
            color: 'var(--accent-foreground)',
            borderRadius: '0.5rem',
            padding: '0.6rem 1.25rem',
            fontSize: '0.9rem',
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          Expo Documentation
        </a>
      </footer>
    </main>
  )
}
