import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Form.scss';

import { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { addTask } from '../../API/taskAPI';
import { addGoal } from '../../API/goalAPI';

import { addTodo } from '../../reducers/todoSlice';
import { addGoal as addGoalAction } from '../../reducers/goalsSlice';

function FormTaskAndGoal() {
  const nameRef = useRef();
  const descriptionRef = useRef();
  const dateRef = useRef();

  const dispatch = useDispatch();
  const menu = useSelector((state) => state.menu.value);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newItem = {
      name: nameRef.current.value,
      description: descriptionRef.current.value,
      dueDate: dateRef.current.value
    };

    try {
      if (menu === 'tasks') {
      await addTask(newItem);
      dispatch(addTodo(newItem));  
      } else {
      await addGoal(newItem);
      dispatch(addGoalAction(newItem));
      }

      nameRef.current.value = '';
      descriptionRef.current.value = '';
      dateRef.current.value = '';

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="space form-margin">

      <Form onSubmit={handleSubmit}>

        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" ref={nameRef} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control as="textarea" rows={3} ref={descriptionRef} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Due Date</Form.Label>
          <Form.Control type="date" ref={dateRef} />
        </Form.Group>

        <Button type="submit" variant="info">
          {menu === 'tasks' ? 'Add Task' : 'Add Goal'}
        </Button>

      </Form>

    </div>
  );
}

export default FormTaskAndGoal;