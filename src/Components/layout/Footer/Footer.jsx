import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>RajaDev</h2>
          <p>
            Building modern, responsive, and high performance web applications
            with great user experience.
          </p>
        </div>

        <div className="footer-links">
          <h4>Navigation</h4>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: raja@gmail.com</p>
          <p>Indonesia</p>
        </div>

        <div className="footer-social">
          <h4>Follow Me</h4>
          <div className="social-icons">
            <a href="#">🌐</a>
            <a href="#">📧</a>
            <a href="#">☎️</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <small>© {year} Raja Mangi. All rights reserved.</small>

        <a href="#top" className="back-to-top">
          ↑ Back to Top
        </a>
      </div>
    </footer>
  );
}

export default Footer;
