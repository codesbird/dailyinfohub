import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <section className="error-area">
          <div className="container">
            <h1>404</h1>
            <h3>Oops! Page Not Found</h3>
            <p>The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
            <Link href="/">Back to Homepage</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
