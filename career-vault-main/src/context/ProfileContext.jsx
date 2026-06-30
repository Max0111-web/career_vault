import {
createContext,
useState,
useEffect
}
from "react";

export const ProfileContext =
createContext();

function ProfileProvider({
children
}){

const[
profile,
setProfile
]
=
useState({

name:"",
email:"",
resume:false

});

useEffect(()=>{

const saved=

JSON.parse(

localStorage.getItem(
"profile"
)

);

if(saved){

setProfile(
saved
);

}

},[]);

return(

<ProfileContext.Provider

value={{

profile,

setProfile

}}

>

{children}

</ProfileContext.Provider>

)

}

export default ProfileProvider;