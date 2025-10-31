
export type Todo = {   
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

export const getTodos = async (): Promise<Array<Todo>> => { 
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    return await response.json();
}

export const getTodoById = async (id: number): Promise<Todo> => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
    return await response.json();

}