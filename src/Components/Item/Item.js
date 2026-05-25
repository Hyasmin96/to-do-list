import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './Item.scss';

import { useDispatch } from 'react-redux';

import { removeTodo } from '../../reducers/todoSlice';
import { removeGoal } from '../../reducers/goalsSlice';

import { removeTask } from '../../API/taskAPI';
import { removeGoal as removeGoalAPI } from '../../API/goalAPI';

function Item({ id, name, description, dueDate, type }) {
  const dispatch = useDispatch();

  const handleDelete = async () => {
  try {
    console.log("DELETE ID REAL:", id);

    if (type === 'tasks') {
      await removeTask(id);
      dispatch(removeTodo(id));
    } else {
      await removeGoalAPI(id);
      dispatch(removeGoal(id));
    }

  } catch (error) {
    console.log(error);
  }
};

  return (
    <Card>
      <Card.Body>

        <Card.Title>{name}</Card.Title>

        <Card.Text className="fw-bold">Descripción</Card.Text>
        <Card.Text>{description}</Card.Text>

        <Card.Text className="fw-bold">Fecha de Vencimiento</Card.Text>
        <Card.Text>{dueDate}</Card.Text>

      </Card.Body>

      <Card.Body>
        <Button variant="danger" onClick={handleDelete}>
          Eliminar
        </Button>
      </Card.Body>
    </Card>
  );
}

export default Item;