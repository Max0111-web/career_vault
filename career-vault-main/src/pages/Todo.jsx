import {
useContext,
useState
}
from "react";

import {
TodoContext
}
from "../context/TodoContext";

function Todo(){

const{

todos,

addTodo,

toggleTodo,

deleteTodo

}

=

useContext(
TodoContext
);

const[
task,
setTask
]
=
useState("");

function add(){

if(
!task.trim()
)
return;

addTodo(task);

setTask("");

}

const progress=

todos.length

?

Math.round(

(

todos.filter(
t=>t.done
).length

/

todos.length

)

*100

)

:

0;

return(

<div className="page"
style={{
padding:"30px"
}}
>

<h1>

Career Todo

</h1>

<br/>

<div
style={{

background:"#fff",

padding:"25px",

borderRadius:"20px",

maxWidth:"700px"

}}

>

<h3>

Progress {progress}%

</h3>

<div className="progress">

<div

className="progress-fill"

style={{
width:`${progress}%`
}}

></div>



<div
style={{

height:"10px",

width:`${progress}%`,

background:"#22c55e",

borderRadius:"10px"

}}

></div>

</div>

<br/>

<input

value={task}

placeholder="Add Task"

onChange={(e)=>

setTask(
e.target.value
)

}

/>

<button
onClick={add}
>

Add

</button>

</div>

<br/>

{

todos.map(

(item)=>(

<div className="card"

key={
item.id
}

style={{



padding:"20px",

marginBottom:"15px",

borderRadius:"18px",

display:"flex",

justifyContent:"space-between",

alignItems:"center"

}}

>

<h3
style={{

textDecoration:

item.done

?

"line-through"

:

"none"

}}
>

{

item.done

?

"✅"

:

"🟡"

}

{" "}

{item.text}

</h3>

<div>

<button

onClick={()=>

toggleTodo(
item.id
)

}

>

{

item.done

?

"Undo"

:

"Done"

}

</button>

<button

onClick={()=>

deleteTodo(
item.id
)

}

>

Delete

</button>

</div>

</div>

)

)

}

</div>

);

}

export default Todo;