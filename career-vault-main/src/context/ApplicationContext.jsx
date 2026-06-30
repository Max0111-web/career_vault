import {createContext,useState,useEffect}from "react";

export const ApplicationContext =createContext();

function ApplicationProvider({ children}){

const[ applications,setApplications] =useState([]);

useEffect(()=>{
const saved=JSON.parse(localStorage.getItem("applications"))
||
[];
setApplications(saved);
},[]);

function sync(data){
setApplications(data);
localStorage.setItem("applications",JSON.stringify(data)
);

}

function addApplication(job){

const newJob={...job,id:Date.now()};
sync(
[newJob,...applications]
);
}

function updateApplication(id,updated){

const data=applications.map(app=>
app.id===id
?
{...app,...updated}
:
app);

sync(data);
}

function removeApplication(id){

const data= applications.filter( app=> app.id!==id);
sync(data);
}

return(

<ApplicationContext.Provider
value={{ applications, addApplication,updateApplication,removeApplication}} >
{children}
</ApplicationContext.Provider>

);

}

export default ApplicationProvider;