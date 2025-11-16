import React from "react";            // ⬅️ ADD THIS
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import './Navbar.css';


function NavScrollExample() {

  // 🔹 Add scroll listener once
  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        document.querySelector(".custom-navbar")
          ?.classList.add("navbar-blur");
      } else {
        document.querySelector(".custom-navbar")
          ?.classList.remove("navbar-blur");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);      // ⬅️ PASTE IT RIGHT HERE (before return)

  return (
    <Navbar expand="lg" className="custom-navbar">
      <Container fluid>
        <Navbar.Brand href="#">🎥 MovieMate</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className=" my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="#home">Home</Nav.Link>
            <NavDropdown title="Genres" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action2.1">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action2.2">Drama</NavDropdown.Item>
              <NavDropdown.Item href="#action2.3">Romance</NavDropdown.Item>
              <NavDropdown.Item href="#action2.4">Adventures</NavDropdown.Item>

              <NavDropdown.Divider />
              <NavDropdown.Item href="#action3">
                Featured Movie
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="#featured" >Featured</Nav.Link>
            <Nav.Link href="#top" >Top</Nav.Link>
            <Nav.Link href="#trending" >Trending</Nav.Link>
            <Nav.Link href="#contact" >Contact</Nav.Link>

          </Nav>

          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavScrollExample;
