import { Link } from "react-router-dom";

function Navbar(){

return(

<div
style={{
background:"#071028",
padding:"20px",
display:"flex",
justifyContent:"space-between",
alignItems:"center"
}}
>

<h2 
style={{ 
color:"white",
margin:0
}}
>

CareerVault

</h2>

<div>

<Link to="/notifications" style={{ textDecoration:"none"}} >

<button
style={{
padding:"10px 18px",
borderRadius:"10px",
cursor:"pointer"
}}
>

🔔

</button>

</Link>

</div>

</div>

)

}

export default Navbar;