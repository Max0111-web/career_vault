import {Link}from"react-router-dom";

function Sidebar(){

return(

<div className="sidebar">

<Link to="/">Dashboard</Link>
<Link to="/applications">Applications</Link>
<Link to="/todo">Todo</Link>
<Link to="/documents">Documents</Link>
<Link to="/profile">Profile</Link>
<Link to="/export">Export</Link>

</div>

)

}

export default Sidebar;