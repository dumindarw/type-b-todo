import React from 'react'

import styled from 'styled-components'
import { useTodos } from '../providers/todoProvider';

const TodoList = () => {

const { todos, toggleComplete, handleDelete ,toggleEditTitle, toggleEditDescription, handleEdit} = useTodos();


  return (
    <StyledTable>
      <tbody>
      {todos.map(todo => (
        <StyledTableRow key={todo._id}>
            <div className={todo.completed ? 'disabled-todo' : 'my-element'}>
              <StyledTableCell><Input readOnly={todo.completed} type='text' value={todo.title}   onChange={(e) => toggleEditTitle(todo._id, e.target.value)}   /></StyledTableCell>
              <StyledTableCell><Input readOnly={todo.completed} type='text' value={todo.description}   onChange={(e) => toggleEditDescription(todo._id, e.target.value)}   /></StyledTableCell>
            </div>
            <StyledTableCell> <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleComplete(todo._id)}
          /></StyledTableCell>
            <StyledTableCell><Button onClick={() => handleDelete(todo._id)}>Delete</Button></StyledTableCell>
            <StyledTableCell><Button onClick={() => handleEdit(todo._id, todo.title, todo.description)}>Edit</Button></StyledTableCell>
        </StyledTableRow>
      ))}
      </tbody>
    </StyledTable>
  );
}

const Input = styled.input`
  background: #3b4049;
  color: #fff;
  border: none;
  border-radius: 3px;
  padding: 5px 8px;
  font-size: 14px;
  height: 20px;
  width: 200px;
  margin-bottom: 6px;

  &::placeholder {
    color: #8d96a8;
  }
`

const Button = styled.button`
  color: #4d62bfff;
  font-size: 1em;
  margin: 0em;
  padding: 0.25em 1em;
  border: 2px solid #4d62bfff;
  border-radius: 3px;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  font-family: Arial, sans-serif;
`;


const StyledTableCell = styled.td`
  border: none;
  padding: 8px;
`;

const StyledTableRow = styled.tr`
    font-family: Arial, sans-serif;
`;

export default TodoList
