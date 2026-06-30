import {useContext,useState}from "react";
import {ApplicationContext}from "../context/ApplicationContext";

function Applications(){

const{

applications,
addApplication,
updateApplication,
removeApplication

}

=
useContext(
ApplicationContext
);

const[
editing,
setEditing
]
=
useState(null);

const[
page,
setPage
]
=
useState(1);

const perPage=4;

const[
form,
setForm
]
=
useState({

company:"",
role:"",
source:"LinkedIn",
status:"Applied",

date:
new Date()
.toLocaleDateString(),

notes:""

});

function handleChange(e){

setForm({

...form,

[e.target.name]:
e.target.value

});

}

function save(){

if(
!form.company
||
!form.role
)
return;

addApplication(form);

setForm({

company:"",
role:"",
source:"LinkedIn",
status:"Applied",

date:
new Date()
.toLocaleDateString(),

notes:""

});

}

function update(){

updateApplication(

editing,

form

);

setEditing(null);

}

function edit(app){

setEditing(
app.id
);

setForm(app);

}

const total=

Math.ceil(

applications.length

/

perPage

);

const start=

(page-1)

*

perPage;

const visible=

applications.slice(

start,

start+perPage

);

return(

<div className="page">

<h1>

Applications

</h1>

<br/>

<div
className="card"
>

<input
name="company"
placeholder="Company"
value={form.company}
onChange={handleChange}
/>

<input
name="role"
placeholder="Role"
value={form.role}
onChange={handleChange}
/>

<select
name="source"
value={form.source}
onChange={handleChange}
>

<option>LinkedIn</option>

<option>Naukri</option>

<option>Career Page</option>

</select>

<select
name="status"
value={form.status}
onChange={handleChange}
>

<option>Applied</option>

<option>Interview</option>

<option>Rejected</option>

<option>Offer</option>

</select>

<textarea

name="notes"

placeholder="Notes"

value={form.notes}

onChange={handleChange}

/>

<button

onClick={

editing

?

update

:

save

}

>

{

editing

?

"Update"

:

"Add Application"

}

</button>

</div>

<br/>

<div
className="grid"
>

{

visible.map(

app=>

<div

key={app.id}

className="card"

>

<div
style={{
display:"flex",
justifyContent:"space-between"
}}
>

<h2>

{app.company}

</h2>

<span
className="badge"
>

{app.status}

</span>

</div>

<br/>

<p>

💼 {app.role}

</p>

<p>

🌐 {app.source}

</p>

<p>

📅 {app.date}

</p>

<p>

📝

{
app.notes
||
"-"
}

</p>

<br/>

<button
onClick={()=>
edit(app)
}
>

Edit

</button>

<button

onClick={()=>

removeApplication(

app.id

)

}

>

Delete

</button>

</div>

)

}

</div>

<br/>

<div
style={{

display:"flex",

justifyContent:"center",

gap:"20px"

}}
>

<button

disabled={
page===1
}

onClick={()=>

setPage(

page-1

)

}

>

Prev

</button>

<h3>

Page

{page}

/

{total}

</h3>

<button

disabled={

page===total

}

onClick={()=>

setPage(

page+1

)

}

>

Next

</button>

</div>

</div>

);

}

export default Applications;