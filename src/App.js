import './App.scss';
import 'bootstrap/dist/css/bootstrap.min.css';
import Item from './Components/Item/Item';
import FormTaskAndGoal from './Components/Form/Form';
import Menu from './Components/Menu/Menu';
import Row from 'react-bootstrap/Row'; 
import Col from 'react-bootstrap/Col'; 
import Container from 'react-bootstrap/Container';
import AddingMobileButton from './Components/AddingMobileButton/AddingMobileButton';
import { useSelector } from 'react-redux';

function App() {
  const menu = useSelector((state) => state.menu.value);
  const todos = useSelector((state) => state.todos.value);
  const goals = useSelector((state) => state.goal.value);
  
  return (
    <div className="App">
      <Menu />

      <Container>
        <Row>
          <Col className="d-none d-md-block">
            <FormTaskAndGoal />
          </Col>

          <Col>
            
            <Row className="d-md-none">
              <div className="bg-transparent overlapping-div">
                <AddingMobileButton className="float-left" />
              </div>
            </Row>

            <Row>
              <div className="scrolling">
                {(menu === 'tasks' ? todos : goals).map((item, index) => (
                <Item
                  key={index}
                  index={index}
                  name={item.name}
                  description={item.description}
                  dueDate={item.dueDate}
                  type={menu}/>
                  ))}
              </div>
            </Row>

          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;