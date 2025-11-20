import React, { useState } from 'react';

import styled from 'styled-components'

import { useTodos } from '../providers/todoProvider';


const AddTodo = () => {

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
  const { createTodo } = useTodos();

  const handleAdd = (e) => {
    console.log("Adding todo:", title);
    createTodo({ title, description });
    setTitle('');
    setDescription('');
  };

  return (

    <Container>
      <Column>
        <Input
        type='text'
        placeholder='Add new todo...'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      </Column>
      <Column>
        <Input
        type='text'
        placeholder='Description'
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      </Column>
      <Column>
      <Button onClick={handleAdd}>Add</Button>
      </Column>
    </Container>

 
  )
}

const Input = styled.input`
  background: #3b4049;
  color: #fff;
  border: none;
  border-radius: 3px;
  padding: 10px 18px;
  font-size: 24px;
  height: 40px;
  width: 500px;
  margin-bottom: 16px;

  &::placeholder {
    color: #8d96a8;
  }
`

const Button = styled.button`
  color: #4d62bfff;
  font-size: 2em;
  margin: 0em;
  padding: 0.25em 1em;
  border: 2px solid #4d62bfff;
  border-radius: 3px;
`;

const Container = styled.div`
  display: flex;
  gap: 20px; 

  @media (max-width: 100px) {
    flex-direction: column;
  }
`;

const Column = styled.div`
  flex: 1; 
  padding: 10px;
`;

export default AddTodo
