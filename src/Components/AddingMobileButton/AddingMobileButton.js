import Button from "react-bootstrap/Button";
import './AddingMobileButton.scss';
import { useSelector } from 'react-redux'; 

function AddingMobileButton({ onClick, className }) {
  const menu = useSelector((state) => state.menu.value);

  return (
    <Button 
      variant="info" 
      className={`btn-addgoal ${className}`} 
      onClick={onClick}
    >
      {menu === 'tasks' ? 'Add Task' : 'Add Goal'}
    </Button>
  );
}

export default AddingMobileButton;
