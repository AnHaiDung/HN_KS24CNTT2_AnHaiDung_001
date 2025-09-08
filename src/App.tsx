import React, { useState } from 'react';
import { Layout } from 'antd';
import TodoHeader from './components/TodoHeader';
import TodoList from './components/TodoList';
import TodoInput from './components/TodoInput';
import './App.css';

const { Content } = Layout;

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');

  const handleToggleComplete = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleDelete = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, { id: Date.now(), text: inputValue.trim(), completed: false }]);
      setInputValue('');
    }
  };

  return (
    <Layout style={{ minHeight: '50vh',width:"100%",backgroundColor:"#ef5366"}}>
      <Content style={{ padding: '50px' }}>
        <TodoHeader />
        <TodoList
          todos={todos}
          onToggleComplete={handleToggleComplete}
          onDelete={handleDelete}
        />
        <h3 style={{color:"white"}}>Add to the todo list</h3>
        <TodoInput
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onAdd={handleAddTodo}
        />
      </Content>
    </Layout>
  );
}