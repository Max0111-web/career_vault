import {useContext,useState } from "react";
import {ApplicationContext} from "../context/ApplicationContext";
import {TodoContext} from "../context/TodoContext";
import {DocumentContext} from "../context/DocumentContext";
import {ProfileContext} from "../context/ProfileContext";
import {ResponsiveContainer,PieChart,Pie,Tooltip,Legend,Cell}from "recharts";

function Dashboard(){

const { applications }=useContext(ApplicationContext);
const { todos }=useContext(TodoContext);
const { docs }=useContext(DocumentContext);
const { profile }=useContext(ProfileContext);

const [index,setIndex]=useState(0);

const completed=todos.filter(t=>t.done).length;

let profileScore=0;

if(profile.name) profileScore+=20;
if(profile.email) profileScore+=20;
if(profile.phone) profileScore+=20;
if(profile.skills) profileScore+=20;
if(profile.github) profileScore+=20;

const chart=[
{
name:"Applied",value:applications.filter(a=>a.status==="Applied").length
},
{
name:"Interview",value:applications.filter(a=>a.status==="Interview").length
},
{
name:"Rejected",value:applications.filter(a=>a.status==="Rejected").length
},
{
name:"Offer",value:applications.filter(a=>a.status==="Offer").length
}
];

const colors=["#2563eb","#f59e0b","#ef4444","#22c55e"];
const upcoming=todos.filter(t=>!t.done).slice(0,4);
const recent=applications.slice().reverse();
const current=recent[index];

function prev(){
if(index>0){ setIndex(index-1);}
}

function next(){
if(index<recent.length-1){
setIndex(index+1);}
}

return(

<div className="dashboard">

<h1 style={{marginBottom:"28px"}}>

Welcome
{
profile.name
||
" Saranya"
}
👋

</h1>

<div className="dashboard-grid">

{/* PROFILE */}

<div className="card">

<h2>Profile Completion</h2>

<h1>

{profileScore}%

</h1>

<div className="progress">

<div
className="progress-fill"
style={{
width:
`${profileScore}%`
}}
></div>

</div>

<br/>

<p>
📄 Applications:
{applications.length}
</p>

<p>
📁 Documents:
{docs.length}
</p>

</div>


{/* CHART */}

<div className="card chart-card">

<h2>

Application Status

</h2>

<ResponsiveContainer
width="100%"
height={260}
>

<PieChart>

<Pie

data={chart}

dataKey="value"

outerRadius={90}

label={(entry)=>
`${entry.name} (${entry.value})`
}

>

{

chart.map(

(_,i)=>(

<Cell

key={i}

fill={colors[i]}

/>

)

)

}

</Pie>

<Tooltip

formatter={(v,n)=>
[
`${v} Applications`,
n
]
}

/>

<Legend/>

</PieChart>

</ResponsiveContainer>

</div>


{/* TASK */}

<div className="card">

<h2>

Upcoming Tasks

</h2>

<br/>

{

upcoming.length===0

?

<p>No pending tasks</p>

:

upcoming.map(

t=>(

<div
className="recent"
key={t.id}
>

📝
{t.text}

</div>

)

)

}

</div>


{/* RECENT APPLICATION */}

<div className="card">

<h2>

Recent Applications

</h2>

<br/>

{

!current

?

<p>No applications</p>

:

<>

<div className="recent">

<h3>

🏢
{
current.company
}

</h3>

<p>

{
current.role
}

</p>

<br/>

<span className="badge">

{
current.status
}

</span>

</div>

<br/>

<div
style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center"
}}
>

<button
onClick={prev}
>

⬅

</button>

<span>

{
index+1
}
/
{
recent.length
}

</span>

<button
onClick={next}
>

➡

</button>

</div>

</>

}

</div>


{/* QUICK */}

<div
className="card full-card"
>

<h2>

Quick Stats

</h2>

<br/>

<div className="stats">

<div>

<h1>✅</h1>

<h2>

{
completed
}

</h2>

<p>

Tasks

</p>

</div>

<div>

<h1>📄</h1>

<h2>

{
applications.length
}

</h2>

<p>

Applications

</p>

</div>

<div>

<h1>📁</h1>

<h2>

{
docs.length
}

</h2>

<p>

Documents

</p>

</div>

</div>

</div>

</div>

</div>

);

}

export default Dashboard;