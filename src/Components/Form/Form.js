import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Form.scss';
import { addTodo } from '../../reducers/todoSlice';
import { addGoal } from '../../reducers/goalsSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useRef } from 'react';

function FormTaskAndGoal() {
  const inputRefName = useRef();
  const inputRefDescription = useRef();
  const inputRefDueDate = useRef();

  const dispatch = useDispatch();
  const menu = useSelector((state) => state.menu.value);

  const addItem = (e) => {
  e.preventDefault();

  const newItem = {
      name: inputRefName.current.value,
      description: inputRefDescription.current.value,
      dueDate: inputRefDueDate.current.value
    };

    if (menu === 'tasks') {
      dispatch(addTodo(newItem));
    } else {
      dispatch(addGoal(newItem));
    }
  };

  return (
    <div className= 'space form-margin'>
    <Form>
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" placeholder="" ref={inputRefName}/>
      </Form.Group>


      <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea">
        <Form.Label>Description</Form.Label>
        <Form.Control as="textarea" rows={3} ref={inputRefDescription}/>
      </Form.Group>


      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Due Date</Form.Label>
        <Form.Control type="date" placeholder="name@example.com" ref={inputRefDueDate}/>
      </Form.Group>

      <Button variant="info" onClick={addItem}>
        {menu === 'tasks' ? 'Add Task' : 'Add Goal'}
      </Button>
    </Form>
    </div>
  );
}

export default FormTaskAndGoal;