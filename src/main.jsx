import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import Modal from "react-modal";
// index.js or main.jsx
import "@fortawesome/fontawesome-free/css/all.min.css";


// Accessibility requirement: tell react-modal the root of your app
Modal.setAppElement("#root");

{/*<StrictMode>*/}
{/*</StrictMode>,*/}
createRoot(document.getElementById('root')).render(
  
    <AuthProvider>
      <App />
    </AuthProvider>
  
)
