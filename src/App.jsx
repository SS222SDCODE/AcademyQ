import React from 'react'
import App_Router from './Router/App_Router';
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <App_Router />
    </>
  );

}

export default App
