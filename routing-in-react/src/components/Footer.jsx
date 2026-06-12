import { Container, Row, Col } from "react-bootstrap";
import "../style/footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-custom bg-dark text-white py-5">
      <Container>
        <Row className="footer-content">
          <Col md={4} className="footer-section">
            <h5 className="footer-title">About Us</h5>
            <p className="footer-text">
              Welcome to our React routing application. We provide the best user
              experience with modern web technologies.
            </p>
          </Col>
          <Col md={4} className="footer-section">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/about">About</a>
              </li>
              <li>
                <a href="/services">Services</a>
              </li>
            </ul>
          </Col>
          <Col md={4} className="footer-section">
            <h5 className="footer-title">Contact Us</h5>
            <p className="footer-text">
              Email: <a href="mailto:info@example.com">info@example.com</a>
            </p>
            <p className="footer-text">
              Phone: <a href="tel:+1234567890">+1 (234) 567-890</a>
            </p>
          </Col>
        </Row>
        <hr className="footer-divider" />
        <Row>
          <Col md={12} className="text-center">
            <p className="footer-copyright">
              &copy; {currentYear} React Router App. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
