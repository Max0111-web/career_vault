import {
createContext,
useState,
useEffect
}
from "react";

export const TodoContext =
createContext();

function TodoProvider({
children
}){

const[
todos,
setTodos
]
=
useState([]);

useEffect(()=>{

const saved=

JSON.parse(

localStorage.getItem(
"todos"
)

)

||

[];

setTodos(
saved
);

},[]);

function sync(data){

setTodos(data);

localStorage.setItem(

"todos",

JSON.stringify(data)

);

}

function addTodo(text){

const updated=[

{

id:
Date.now(),

text,

done:false

},

...todos

];

sync(updated);

}

function toggleTodo(id){

const updated=

todos.map(

t=>

t.id===id

?

{

...t,

done:
!t.done

}

:

t

);

sync(updated);

}

function deleteTodo(id){

const updated=

todos.filter(

t=>

t.id!==id

);

sync(updated);

}

return(

<TodoContext.Provider

value={{

todos,

addTodo,

toggleTodo,

deleteTodo

}}

>

{children}

</TodoContext.Provider>

);

}

export default TodoProvider;