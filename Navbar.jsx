import React from 'react'
import { Link } from 'react-router-dom'


function Navbar() {
  return (
    <div className='nav' >
       
       <ul style={{ listStyle: "none", marginLeft:"500px",  display: "flex",  gap: "20px",     }}>
         <li>
            <Link to={"/home"}>Home</Link>          
        </li>
        <li>
            <Link to={"/about"} >About</Link>
        </li>
         <li>
        <Link to={"/contact"}>Contact</Link>     

        </li>      
        
       </ul>
    </div>
  )
}

export default Navbar
