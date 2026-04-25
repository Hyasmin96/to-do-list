import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './Item.scss';
import { useDispatch } from 'react-redux';
import { removeTodo } from '../../reducers/todoSlice';
import { removeGoal } from '../../reducers/goalsSlice'

function Item({ name, description, dueDate, index, type }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (type === 'tasks') {
      dispatch(removeTodo(index));
    } else {
      dispatch(removeGoal(index));
    }
  };

  return (
    <Card > 
      <Card.Body>
        <Card.Title>{name}</Card.Title>

        <Card.Text className="fw-bold">
          Descripción
        </Card.Text>
        <Card.Text>
          {description}
        </Card.Text>
        
        <Card.Text className='fw-bold'>
          Fecha de Vencimiento
        </Card.Text>
         <Card.Text>
          {dueDate}
        </Card.Text>
        </Card.Body>
      <Card.Body>
        <Button>Editar</Button>
        <Button onClick={handleDelete}>
          Eliminar
        </Button>
      </Card.Body>
    </Card>
  );
}

export default Item;