import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, Button, Form, ListGroup, ListGroupItem, ButtonGroup } from 'react-bootstrap';

function App() {

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  })

  const [newTask, setNewTask] = useState('');

  const [filter, setFilter] = useState('all');

  const [editingIndex, setEditingIndex] = useState(null);

  const inputRef = useRef(null);

  const editInputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    const taskText = inputRef.current.value;

    if (taskText.trim() === '') return;
    setTasks([...tasks, { text: taskText, completed: false }]);
    setNewTask('');

    inputRef.current.value = '';
  }

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  }

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
    if (editingIndex === index) setEditingIndex(null);
  }

  const saveEditTask = (index) => {
    const updatedText = editInputRef.current.value;
    if (updatedText.trim() === '') return;
    const newTasks = [...tasks];
    newTasks[index].text = updatedText;
    setTasks(newTasks);
    setEditingIndex(null);
  };

  const filterTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'incomplete') return !task.completed;
    return true;
  })


  return (
    <>
      <Container>
        <Row className='justify-content-md-center'>
          <Col md='5'>
            <h1 className='text-center'>Todo List by Keera</h1>
            <Form onSubmit={(e) => { e.preventDefault(); addTask(); }}>
              <Form.Group controlId='formNewTask'>
                <Form.Control
                  type='text'
                  placeholder='Enter a New Task'
                  ref={inputRef}
                ></Form.Control>

                <Button variant='success' className='w-100 mt-3' type='submit'>Add Task</Button>
              </Form.Group>
            </Form>

            <ButtonGroup className='mt-4'>
              <Button
                variant={filter === 'all' ? 'primary' : 'outline-primary'}
                onClick={() => setFilter('all')}
              >All</Button>
              <Button
                variant={filter === 'completed' ? 'primary' : 'outline-primary'}
                onClick={() => setFilter('completed')}
              >Completed</Button>
              <Button
                variant={filter === 'incomplete' ? 'primary' : 'outline-primary'}
                onClick={() => setFilter('incomplete')}
              >Incomplete</Button>
            </ButtonGroup>

            <ListGroup className='mt-4'>
              {filterTasks.map((task, index) => {
                const originalIndex = tasks.findIndex(t => t === task);
                return (
                  <ListGroupItem key={originalIndex} className='justify-content-between d-flex align-items-center gap-2'>

                    {editingIndex === originalIndex ? (
                      <Form.Control
                        type="text"
                        defaultValue={task.text}
                        ref={editInputRef}
                        size="sm"
                      />
                    ) : (
                      <span style={{ textDecoration: task.completed ? "line-through" : "none", wordBreak: 'break-all' }}>
                        {task.text}
                      </span>
                    )}

                    <div className="d-flex gap-1 shrink-0">
                      {editingIndex === originalIndex ? (
                        <>
                          <Button variant='success' size='sm' onClick={() => saveEditTask(originalIndex)}>
                            Save
                          </Button>
                          <Button variant='secondary' size='sm' onClick={() => setEditingIndex(null)}>
                            Cancel
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button
                            variant={task.completed ? "secondary" : "success"}
                            size='sm'
                            onClick={() => toggleTask(originalIndex)}
                          >
                            {task.completed ? "Undo" : "Complete"}
                          </Button>
                          <Button variant='warning' size='sm' onClick={() => setEditingIndex(originalIndex)}>
                            Edit
                          </Button>
                          <Button variant='danger' size='sm' onClick={() => deleteTask(originalIndex)}>
                            Delete
                          </Button>
                        </>
                      )}
                    </div>
                  </ListGroupItem>
                )
              })}
            </ListGroup>
          </Col>
        </Row>

      </Container>
    </>

  )
}
export default App