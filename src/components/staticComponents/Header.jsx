import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

function Header() {
  return (
    <Navbar bg="dark" variant="dark" className="px-3">
      <Navbar.Brand href="#">EpiBooks</Navbar.Brand>
      <Nav>
        <Nav.Link href="#">Shop</Nav.Link>
        <Nav.Link href="#">About</Nav.Link>
        <Nav.Link href="#">Browse</Nav.Link>
      </Nav>
    </Navbar>
  );
}

export default Header;
