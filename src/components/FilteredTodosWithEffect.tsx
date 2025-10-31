import React, {useState, useEffect} from 'react'
import { getTodos, type Todo } from '../api/todo'

const FilteredTodosWithEffect = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'completed' | 'incomplete'>('completed');

  useEffect(() => {
    const fetchTodos = async () => {
      const todos = await getTodos();
      console.log(todos);

      setTodos(todos);
      setLoading(false);
    };
    console.log('getting todos...');
    fetchTodos();
  }, []);

  // THIS USEFFECT HERE WILL RUN ENDLESSLY, BECAUSE TODOS IS GETTING UPDATED EVERY SINGLE TIME
  // HOW DO YOU ASK, FILTER OPERATION IS CREATING A NEW ARRAY EVERY TIME
  // SO EVERY TIME TODOS CHANGES, THIS EFFECT WILL RUN AGAIN, CAUSING AN ENDLESS LOOP
  useEffect(() => {
    // This effect runs whenever the filter changes
    // In this case, we don't need to do anything special here
    // since filtering is done in the render method
    setTodos(todos.filter(todo => {
      if (filter === 'completed') return todo.completed;
      if (filter === 'incomplete') return !todo.completed;
      return true;
    }))
    console.log('filtering todos...')
  }, [filter, todos]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
        <button onClick={() => setFilter('incomplete')}>Incomplete</button>
      {todos.map(todo => (
        <div key={todo.id}>{todo.title}</div>
      ))}
    </div>
  )
}

export default FilteredTodosWithEffect