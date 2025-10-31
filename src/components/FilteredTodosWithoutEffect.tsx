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


  return (
    <div>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
        <button onClick={() => setFilter('incomplete')}>Incomplete</button>
      {!loading && todos.filter((todo)=> {
        if (filter === 'completed') return todo.completed;
        if (filter === 'incomplete') return !todo.completed;
        return true;
      }).map(todo => (
        <div key={todo.id}>{todo.title} - <span>{todo.completed ? '✅' : '❌'}</span></div>
      ))}
      {loading && <div>Loading...</div>}
    </div>
  )
}

export default FilteredTodosWithEffect