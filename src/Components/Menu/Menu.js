import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './Menu.scss';
import { useDispatch } from 'react-redux';
import { setMenu } from '../../reducers/menuSlice';

function Menu() {
  const dispatch = useDispatch();

  return (
    <Navbar expand="lg" className="navbar navbar-dark bg-dark">
      <Container>
        <Navbar.Brand>React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse >
          <Nav >
            <Nav.Link onClick={() => dispatch(setMenu('tasks'))}>
              Tasks
            </Nav.Link>

            <Nav.Link onClick={() => dispatch(setMenu('goals'))}>
              Goals
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Menu;