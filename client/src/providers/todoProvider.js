import React, { createContext, useContext, useState, useEffect } from 'react';

const TodoContext = createContext();

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState([]);

    useEffect(() => {
      fetch('http://localhost:8000/api/todoes')
        .then(response => response.json())
        .then(json => {
          setTodos(json)
        })
        .catch(error => console.error(error));
    }, []);

    const complete = (id, completed) => {
        fetch(`http://localhost:8000/api/todoes/${id}/done`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "completed": completed
            })
        })
    }


  // Add a new todo
  const createTodo = (todo) => {
    const newTodo = {
      _id: Date.now().toString(),
      title: todo.title,
      description: todo.description,
      completed: false,
    };

    fetch(`http://localhost:8000/api/todoes`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newTodo)
        })
    setTodos(prev => [...prev, newTodo]);
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:8000/api/todoes/${id}`, {
      method: "DELETE",
    })
    setTodos(prev => prev.filter(todo => todo._id !== id));
  }

  const handleEdit = (id, title, description) => {
    fetch(`http://localhost:8000/api/todoes/${id}`, {
      method: "PUT",
      headers: {
                "Content-Type": "application/json"
            },
       body: JSON.stringify({
                "title": title,
                "description": description
        })
    })
    //setTodos(prev => prev.filter(todo => todo._id !== id));
  }

  const toggleComplete = (id) => {
    setTodos(prev =>
      prev.map(todo =>{
        if(todo._id === id) {
          complete(id, !todo.completed);
          return { ...todo, completed: !todo.completed };
        }
        return todo;
      }
      )
    );
  };

  const toggleEditTitle = (id, title) => {
    setTodos(prev => 
        prev.map(todo =>{
                if(todo._id === id) {
                    return { ...todo, title: title, _id: id };
                }
                return todo;
        })
    );
    
  };

  const toggleEditDescription = (id, description) => {
    setTodos(prev =>
       prev.map(todo =>{
        if(todo._id === id) {
            return { ...todo, description: description,  _id: id };
        }
        return todo;
    })
    );
  };

  return (
    <TodoContext.Provider value={{ todos, setTodos, createTodo, toggleComplete, handleDelete, handleEdit, toggleEditTitle, toggleEditDescription }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  return useContext(TodoContext);
}