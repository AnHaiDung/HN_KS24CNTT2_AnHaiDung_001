import React from 'react';
import { List } from 'antd';
import TodoItem from './TodoIteam';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodoListProps {
  todos: Todo[];
  onToggleComplete: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TodoList({ todos, onToggleComplete, onDelete }: TodoListProps) {
  return (
    <List
      dataSource={todos}
      renderItem={(todo) => (
        <TodoItem
          todo={todo}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
        />
      )}
    />
  );
}