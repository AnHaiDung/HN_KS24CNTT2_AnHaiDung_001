import React from 'react';
import { Input, Button } from 'antd';

interface TodoInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAdd: () => void;
}

export default function TodoInput({ value, onChange, onAdd }: TodoInputProps) {
  return (
    <div style={{display:"flex" ,marginTop: '20px'}}>
      <Input
        value={value}
        onChange={onChange}
        placeholder="Thêm công việc mới"
        onPressEnter={onAdd}
      />
      <Button type="primary" onClick={onAdd} disabled={!value.trim()}>
        ADD ITEM
      </Button>
    </div>
  );
}