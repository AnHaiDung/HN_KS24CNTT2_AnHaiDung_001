import React from 'react';
import { Checkbox, Button, List } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodoItemProps {
  todo: Todo;
  onToggleComplete: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TodoItem({ todo, onToggleComplete, onDelete }: TodoItemProps) {
  return (
    <List.Item
      style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
    >
      <div style={{display:"flex", backgroundColor:"#f16674", width:"100%",justifyContent:"space-between"}}>
        <div style={{paddingTop:"5px", color:"white"}}>{todo.text}</div>
        <div>
          <Checkbox
          checked={todo.completed}
          onChange={() => onToggleComplete(todo.id)}
          />
          <Button
            type="text"
            icon={<DeleteOutlined />}
            onClick={() => onDelete(todo.id)}
            style={{color:"white"}}
          />
        </div>
      </div>
    </List.Item>
  );
}