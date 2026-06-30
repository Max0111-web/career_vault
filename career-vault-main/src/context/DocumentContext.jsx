import {createContext,useState,useEffect}from "react";

export const DocumentContext =createContext();

function DocumentProvider({children}){

const[docs,setDocs]=useState([]);

useEffect(()=>{const saved=JSON.parse(
localStorage.getItem(
"documents"
)
);

if(saved){
setDocs(saved);
}

},[]);

function addDoc(doc){
const updated=[...docs,

{
id:
Date.now(),
...doc
}

];

setDocs(updated);

localStorage.setItem(

"documents",

JSON.stringify(updated)

);

}

function remove(id){

const updated=

docs.filter(

d=>

d.id!==id

);

setDocs(updated);

localStorage.setItem(

"documents",

JSON.stringify(updated)

);

}

return(

<DocumentContext.Provider

value={{

docs,

addDoc,

remove

}}

>

{children}

</DocumentContext.Provider>

)

}

export default DocumentProvider;