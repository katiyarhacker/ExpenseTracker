import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex w-[100%] bg-black text-white flex-row justify-center h-[40px] items-center'>
    <ul className='flex gap-4'>
     <NavLink 
        to="/" 
        className={({isActive}) => 
          isActive ? "text-blue-500 font-bold" : ""
        }
      >
        Home
      </NavLink>
        
    
      <NavLink 
        to="/add" 
        className={({isActive}) => 
          isActive ? "text-blue-500 font-bold" : ""
        }
      >
        Add Transaction
      </NavLink>

       <NavLink 
        to="/list" 
        className={({isActive}) => 
          isActive ? "text-blue-500 font-bold" : ""
        }
      >
        List
      </NavLink>
    </ul>
    </div>
  )
}

export default Navbar
