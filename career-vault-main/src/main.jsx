import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/global.css"
import App from './App.jsx'
import ApplicationProvider from "./context/ApplicationContext";
import TodoProvider from "./context/TodoContext";
import DocumentProvider from "./context/DocumentContext";
import ProfileProvider from "./context/ProfileContext";
import "./styles/app.css";

createRoot(document.getElementById('root')).render(
  


<ApplicationProvider>

<TodoProvider>

<DocumentProvider>

<ProfileProvider>

<App/>

</ProfileProvider>

</DocumentProvider>

</TodoProvider>

</ApplicationProvider>


)
