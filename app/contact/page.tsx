import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the Daily Info Hub team.',
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <div className="category-header">
          <div className="container">
            <h2>Contact <span>Us</span></h2>
          </div>
        </div>
        <section className="contact-area">
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <div className="contact-title">
                  <h3>Send us a message</h3>
                  <p>Have a news tip or want to get in touch? Fill out the form below.</p>
                </div>
                <form className="contact-form" onSubmit={e => e.preventDefault()}>
                  <div className="row">
                    <div className="col-md-6">
                      <input type="text" placeholder="Your Name" required />
                    </div>
                    <div className="col-md-6">
                      <input type="email" placeholder="Your Email" required />
                    </div>
                  </div>
                  <input type="text" placeholder="Subject" />
                  <textarea placeholder="Your Message" />
                  <button type="submit">Send Message</button>
                </form>
              </div>
              <div className="col-lg-4">
                <div style={{ paddingTop: 20 }}>
                  <div className="contact-info-item">
                    <div className="icon"><i className="fas fa-map-marker-alt" /></div>
                    <div className="content">
                      <h5>Address</h5>
                      <p>123 News Street, Media City, NY 10001</p>
                    </div>
                  </div>
                  <div className="contact-info-item">
                    <div className="icon"><i className="fas fa-phone" /></div>
                    <div className="content">
                      <h5>Phone</h5>
                      <p>+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="contact-info-item">
                    <div className="icon"><i className="fas fa-envelope" /></div>
                    <div className="content">
                      <h5>Email</h5>
                      <p>info@dailyinfohub.com</p>
                    </div>
                  </div>
                  <div className="contact-info-item">
                    <div className="icon"><i className="fas fa-clock" /></div>
                    <div className="content">
                      <h5>Working Hours</h5>
                      <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
