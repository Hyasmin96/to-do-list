import './App.scss';
import 'bootstrap/dist/css/bootstrap.min.css';

import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Item from './Components/Item/Item';
import FormTaskAndGoal from './Components/Form/Form';
import Menu from './Components/Menu/Menu';
import AddingMobileButton from './Components/AddingMobileButton/AddingMobileButton';

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Modal from 'react-bootstrap/Modal';

import { getTasks } from './API/taskAPI';
import { getGoals } from './API/goalAPI';

import { setTodos } from './reducers/todoSlice';
import { setGoals } from './reducers/goalsSlice';

function App() {
  const [showModal, setShowModal] = useState(false);

  const menu = useSelector((state) => state.menu.value);
  const todos = useSelector((state) => state.todos.value);
  const goals = useSelector((state) => state.goal.value);

  const dispatch = useDispatch();

  const handleOpenModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const tasksData = await getTasks();
        const goalsData = await getGoals();

        dispatch(setTodos(tasksData));
        dispatch(setGoals(goalsData));

      } catch (error) {
        console.log(error);
      }
    };

    loadData();
  }, [dispatch]);

  return (
    <div className="App">
      <Menu />

      <Container>
        <Row>

          <Col className="d-none d-md-block">
            <FormTaskAndGoal />
          </Col>

          <Col>

            <div className="d-md-none overlapping-div" onClick={handleOpenModal}>
              <AddingMobileButton />
            </div>

            <Row>
              <div className="scrolling">

                {(menu === 'tasks' ? todos : goals).map((item) => (
                  <Item
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    description={item.description}
                    dueDate={item.dueDate}
                    type={menu}
                  />
                ))}

              </div>
            </Row>

          </Col>
        </Row>
      </Container>

      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {menu === 'tasks' ? 'Agregar tarea' : 'Agregar meta'}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <FormTaskAndGoal />
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default App;