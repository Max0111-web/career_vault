import { useContext } from "react";

import jsPDF from "jspdf";

import { ApplicationContext }
from "../context/ApplicationContext";

import { TodoContext }
from "../context/TodoContext";

import { DocumentContext }
from "../context/DocumentContext";

import { ProfileContext }
from "../context/ProfileContext";

function Export(){

const {
applications
}
=
useContext(
ApplicationContext
);

const {
todos
}
=
useContext(
TodoContext
);

const {
docs
}
=
useContext(
DocumentContext
);

const {
profile
}
=
useContext(
ProfileContext
);

const completed=

todos.filter(
t=>t.done
).length;

function exportPDF(){

const pdf=
new jsPDF();

pdf.setFontSize(20);

pdf.text(
"CareerVault Report",
20,
20
);

pdf.setFontSize(12);

pdf.text(

`Name:
${profile.name||"-"}`,

20,
50

);

pdf.text(

`Email:
${profile.email||"-"}`,

20,
60

);

pdf.text(

`Applications:
${applications.length}`,

20,
90

);

pdf.text(

`Todo:
${completed}/${todos.length}`,

20,
100

);

pdf.text(

`Documents:
${docs.length}`,

20,
110

);

pdf.save(
"career-report.pdf"
);

}

return(

<div className="page">

<h1>

Career Report

</h1>

<br/>

<div className="card"

style={{



padding:"30px",

borderRadius:"16px"

}}

>

<h2>

Profile

</h2>

<p>

Name:
{
profile.name
||
"Not Added"
}

</p>

<p>

Email:
{
profile.email
||
"Not Added"
}

</p>

<hr/>

<p>

Applications:
{
applications.length
}

</p>

<p>

Todo:
{
completed
}

/

{
todos.length
}

</p>

<p>

Documents:
{
docs.length
}

</p>

<br/>

<button
onClick={
exportPDF
}
>

Export PDF

</button>

</div>

</div>

)

}

export default Export;