
import React, { useState, useEffect } from 'react';
import styled from 'styled-components'


import TodoList from './components/TodoList'
import AddTodo from './components/AddTodo'
import {TodoProvider, useTodos } from './providers/todoProvider';

function App() {

  return (<TodoProvider>
          <Wrapper>
              <TodosWrapper>
                <AddTodo  />
                <TodoList />
              </TodosWrapper>
          </Wrapper>
          </TodoProvider>
              );
}

const Wrapper = styled.div`
  background-color: #282c34;
  min-height: 500vh;
  display: flex;
  flex-direction: column;
  align-items: left;
  justify-content: left;
  font-size: 14px;
  color: white;
`

const TodosWrapper = styled.div`
  max-width: 500px;
  display: flex;
  flex-direction: column;
`

export default App