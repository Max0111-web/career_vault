import { useContext } from "react";

import { ApplicationContext } from "../context/ApplicationContext";
import { TodoContext } from "../context/TodoContext";
import { DocumentContext } from "../context/DocumentContext";
import { ProfileContext } from "../context/ProfileContext";

function Notifications(){

const { applications } =
useContext(ApplicationContext);

const { todos } =
useContext(TodoContext);

const { docs } =
useContext(DocumentContext);

const { profile } =
useContext(ProfileContext);

const notifications=[];

if(
applications.some(
a=>a.status==="Interview"
)
){

notifications.push(
"🎯 Interview in progress"
);

}

if(
todos.some(
t=>!t.done
)
){

notifications.push(
"⏰ Pending todo tasks"
);

}

if(
docs.length===0
){

notifications.push(
"📄 Upload important documents"
);

}

if(
!profile?.resume
){

notifications.push(
"👤 Complete profile"
);

}

return(

<div className="page">

<h1>

Notifications

</h1>

<br/>

{

notifications.length===0

?

(

<h2>

No Notifications 🎉

</h2>

)

:

(

notifications.map(

(n,index)=>(

<div className="card"

key={index}

style={{



padding:"20px",

marginBottom:"15px",

borderRadius:"15px"

}}

>

{n}

</div>

)

)

)

}

</div>

)

}

export default Notifications;