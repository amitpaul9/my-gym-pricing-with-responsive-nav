
import { Menu, X } from "lucide-react";
import React, { useState } from "react";

const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Products",
    path: "/products",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];


const Navbar = () => {

  const [open, setOpen] = useState(false)

 const link = navLinks.map(route => <li key={route.id} className="mr-10">
    <a href={route.path}>{route.name}</a>
    </li>)


  return (
    <nav className="flex justify-between mx-10">
     <span className="flex" onClick={() => setOpen(!open)}>

      {
        open ? <X className="md:hidden"></X> : <Menu className="md:hidden"></Menu>
      }
     

     <ul className={`md:hidden absolute px-4 bg-gray-900 duration-1000 ${open ? "top-6" : "-top-40"}`}>{link}</ul>
      
    <h3 className="ml-4 md:text-2xl font-bold">My Gym Menbership</h3>
   </span>


      <ul className="md:flex hidden">
 {link}
     </ul>
    <button>Sign In</button>

    </nav>
  );
};

export default Navbar;
