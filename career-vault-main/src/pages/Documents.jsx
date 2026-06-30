import {
useState,
useEffect
}
from "react";

function Documents(){

const[
docs,
setDocs
]
=
useState([]);

const[
category,
setCategory
]
=
useState("Resume");

useEffect(()=>{

let saved=[];

try{

saved=

JSON.parse(

localStorage.getItem(
"documents"
)

)

||

[];

}

catch{

saved=[];

}

setDocs(
saved
);

},[]);

function upload(e){

const file=
e.target.files[0];

if(
!file
)
return;

const reader=
new FileReader();

reader.onload=()=>{

const newDoc={

id:
Date.now(),

name:
file.name,

type:
file.type
||
"",

category,

data:
reader.result

};

const updated=[

newDoc,

...docs

];

setDocs(
updated
);

localStorage.setItem(

"documents",

JSON.stringify(
updated
)

);

};

reader.readAsDataURL(
file
);

}

function remove(id){

const updated=

docs.filter(

d=>

d.id!==id

);

setDocs(
updated
);

localStorage.setItem(

"documents",

JSON.stringify(
updated
)

);

}

return(

<div className="page"
style={{
padding:"30px"
}}
>

<h1>

Document Vault

</h1>

<br/>

<div className="card"
style={{



padding:"25px",

borderRadius:"18px",

maxWidth:"650px",

boxShadow:
"0 2px 10px rgba(0,0,0,.08)"

}}

>

<h3>

Upload Document

</h3>

<br/>

<select

value={
category
}

onChange={(e)=>

setCategory(
e.target.value
)

}

>

<option>

Resume

</option>

<option>

Marksheet

</option>

<option>

Photo

</option>

<option>

Certificate

</option>

</select>

<br/><br/>

<input

type="file"

onChange={
upload
}

/>

</div>

<br/>

{

docs.length===0

?

(

<h2>

No Documents Uploaded

</h2>

)

:

(

docs.map(

(doc)=>(

<div className="card"

key={
doc.id
}

style={{



padding:"20px",

marginBottom:"20px",

borderRadius:"18px",

boxShadow:
"0 2px 10px rgba(0,0,0,.08)"

}}

>

<h3>

📄
{doc.name}

</h3>

<p>

Category:
{doc.category}

</p>

{

doc.type

&&

doc.type.includes(
"image"
)

?

(

<img

src={
doc.data
}

alt="preview"

style={{

width:"180px",

borderRadius:"12px"

}}

/>

)

:

doc.type

&&

doc.type.includes(
"pdf"
)

?

(

<div>

<button

onClick={()=>{

const win=

window.open();

win.document.write(`

<iframe

src="${doc.data}"

width="100%"

height="100%"

style="border:none"

>

</iframe>

`);

}}

>

Open PDF

</button>
</div>

)

:

(

<p>

Preview unavailable

</p>

)

}

<br/><br/>

<button

onClick={()=>

remove(
doc.id
)

}

>

Delete

</button>

</div>

)

)

)

}

</div>

)

}

export default Documents;