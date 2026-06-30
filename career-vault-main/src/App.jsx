import {
BrowserRouter,
Routes,
Route
}
from
"react-router-dom";

import Navbar from "./components/Navbar";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";

import Applications from "./pages/Applications";

import Todo from "./pages/Todo";

import Documents from "./pages/Documents";


import Profile from "./pages/Profile";

import Notifications from "./pages/Notifications";

import Export from "./pages/Export";

function App(){

return(

<BrowserRouter>

<Navbar/>

<div
style={{
display:"flex"
}}
>

<Sidebar/>

<div
style={{
padding:"30px"
}}
>

<Routes>

<Route
path="/"
element={<Dashboard/>}
/>

<Route
path="/applications"
element={<Applications/>}
/>

<Route
path="/todo"
element={<Todo/>}
/>

<Route
path="/documents"
element={<Documents/>}
/>



<Route
path="/profile"
element={<Profile/>}
/>

<Route
path="/notifications"
element={<Notifications/>}
/>

<Route
path="/export"
element={<Export/>}
/>

</Routes>

</div>

</div>

</BrowserRouter>

)

}

export default App;