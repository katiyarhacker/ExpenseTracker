import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import TransactionForm from './components/TransactionForm'
import Navbar from './components/Navbar'
import TransactionList from './components/TransactionList'
import Header from './components/Header'

function App() {
  const router=createBrowserRouter(
  [
    {
      path:"/",
      element:
      <div>
        <Navbar/>
        <Header/>
      </div>
    },
    {
      path:"/list",
      element:
      <div>
        <Navbar/>
        <TransactionList/>
      </div>
    },
     {
      path:"/add",
      element:
      <div>
        <Navbar/>
        <TransactionForm/>
      </div>
    },
    
  ]

)
 

  return (
    <>
     <RouterProvider router={router}/>
      
    </>
  )
}

export default App
