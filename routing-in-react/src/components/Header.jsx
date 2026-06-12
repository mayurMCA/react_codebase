import { Navbar, Nav, Container } from "react-bootstrap";
import "../style/header.css";
import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <Navbar bg="dark" expand="lg" sticky="top" className="navbar-custom">
      <Container>
        <NavLink className="brand-text">
          <i className="fas fa-globe"></i> ReactRouter App
        </NavLink>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto nav-links">
            <NavLink 
            style={({isActive}) => ({ color: isActive? "red" : "black"})}
             to="/" className="nav-item">Home</NavLink>
            <NavLink 
            style={({isActive}) => ({ color: isActive? "red" : "black"})}
            to="/about" className="nav-item">About</NavLink>
            <NavLink
            style={({isActive}) => ({ color: isActive? "red" : "black"})}
             to="/service" className="nav-item">Services</NavLink>
             <NavLink to="/concerts"
             style={({isActive}) => ({ color: isActive? "red" : "black"})}
              className="nav-item">Concerts</NavLink>

              {/* <Link 
               className="nav-item" to="/service">Services</Link> */}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
