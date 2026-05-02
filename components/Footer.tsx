import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="footer-area">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6">
            <div className="footer-widget">
              <div style={{ marginBottom: 15 }}>
                <Image src="/images/logo/logo-white.png" alt="Daily Info Hub" width={150} height={40} />
              </div>
              <p>Daily Info Hub is your trusted source for breaking news, in-depth analysis, and the latest updates from around the world.</p>
              <div className="footer-social">
                <ul>
                  <li><a href="#"><i className="fab fa-facebook-f" /></a></li>
                  <li><a href="#"><i className="fab fa-twitter" /></a></li>
                  <li><a href="#"><i className="fab fa-youtube" /></a></li>
                  <li><a href="#"><i className="fab fa-instagram" /></a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-2 col-md-6">
            <div className="footer-widget">
              <h4 className="title">Categories</h4>
              <ul>
                <li><Link href="/business"><i className="fas fa-angle-right" />Business</Link></li>
                <li><Link href="/entertainment"><i className="fas fa-angle-right" />Entertainment</Link></li>
                <li><Link href="/sports"><i className="fas fa-angle-right" />Sports</Link></li>
                <li><Link href="/technology"><i className="fas fa-angle-right" />Technology</Link></li>
                <li><Link href="/trending"><i className="fas fa-angle-right" />Trending</Link></li>
                <li><Link href="/features"><i className="fas fa-angle-right" />Features</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="footer-widget">
              <h4 className="title">Quick Links</h4>
              <ul>
                <li><Link href="/about"><i className="fas fa-angle-right" />About Us</Link></li>
                <li><Link href="/contact"><i className="fas fa-angle-right" />Contact</Link></li>
                <li><Link href="/archive"><i className="fas fa-angle-right" />Archive</Link></li>
                <li><Link href="#"><i className="fas fa-angle-right" />Privacy Policy</Link></li>
                <li><Link href="#"><i className="fas fa-angle-right" />Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="footer-widget">
              <h4 className="title">Newsletter</h4>
              <p>Subscribe to get the latest news delivered to your inbox.</p>
              <div className="newsletter-box" style={{ padding: 0, background: 'transparent', marginTop: 0 }}>
                <div className="input-box">
                  <input type="email" placeholder="Your email address" />
                  <button type="button">SIGN UP</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-copyright">
        <div className="container">
          <p>© {new Date().getFullYear()} <Link href="/">Daily Info Hub</Link>. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
