import {
useContext,
useState,
useEffect
}
from "react";

import {
ProfileContext
}
from "../context/ProfileContext";

function Profile(){

const{
profile,
setProfile
}
=
useContext(
ProfileContext
);

const[
completion,
setCompletion
]
=
useState(0);

useEffect(()=>{

let score=0;

if(profile?.name) score+=15;
if(profile?.email) score+=15;
if(profile?.phone) score+=15;
if(profile?.skills) score+=15;
if(profile?.github) score+=15;
if(profile?.linkedin) score+=15;
if(profile?.portfolio) score+=10;

setCompletion(score);

},[profile]);

function change(e){

setProfile({

...profile,

[e.target.name]:
e.target.value

});

}

function uploadPhoto(e){

const file=
e.target.files[0];

if(!file)
return;

const reader=
new FileReader();

reader.onload=()=>{

setProfile({

...profile,

photo:
reader.result

});

};

reader.readAsDataURL(file);

}

function save(){

localStorage.setItem(

"profile",

JSON.stringify(profile)

);

alert(
"Profile Saved"
);

}

return(

<div className="page">

<h1>

My Profile

</h1>

<br/>

<div

className="card"

style={{

maxWidth:"1000px",

padding:"40px",

display:"grid",

gridTemplateColumns:
"300px 1fr",

gap:"50px"

}}

>

{/* LEFT */}

<div
style={{
textAlign:"center"
}}
>

{

profile?.photo

?

(

<img

src={profile.photo}

alt="profile"

className="avatar"

/>

)

:

(

<div

className="avatar"

style={{
background:"#ddd"
}}

></div>

)

}

<br/><br/>

<input

type="file"

accept="image/*"

onChange={uploadPhoto}

/>

<br/><br/>

<h2>

Profile Completion

</h2>

<br/>

<div className="progress">

<div

className="progress-fill"

style={{
width:`${completion}%`
}}

></div>

</div>

<br/>

<h3>

{completion}% Complete

</h3>

</div>

{/* RIGHT */}

<div>

<input

name="name"

placeholder="Name"

value={profile?.name||""}

onChange={change}

/>

<input

name="email"

placeholder="Email"

value={profile?.email||""}

onChange={change}

/>

<input

name="phone"

placeholder="Phone"

value={profile?.phone||""}

onChange={change}

/>

<input

name="skills"

placeholder="Skills"

value={profile?.skills||""}

onChange={change}

/>

<input

name="github"

placeholder="Github"

value={profile?.github||""}

onChange={change}

/>

<input

name="linkedin"

placeholder="LinkedIn"

value={profile?.linkedin||""}

onChange={change}

/>

<input

name="portfolio"

placeholder="Portfolio"

value={profile?.portfolio||""}

onChange={change}

/>

<button
onClick={save}
>

Save Profile

</button>

</div>

</div>

</div>

);

}

export default Profile;