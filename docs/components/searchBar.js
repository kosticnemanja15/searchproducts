'use client'

import { useEffect, useState } from "react";

const SearchBar = () => {

    const[searchTerm,setSearchTerm] = useState("");
    const[timer,setTimer] = useState(null);
    const[searchResults,setSearchResults] = useState([]);

   const search = async (searchTerm) =>{
      const response = await fetch('https://dummyjson.com/products/search?q='+searchTerm);
      const data = await response.json();
      setSearchResults(data.products);
      
   }

   useEffect(()=> {

    if (!searchTerm.trim()) {
        setSearchResults([]);
        return;
    }

     const newTimer = setTimeout(()=>{
         search(searchTerm);
     },300);

     setTimer(newTimer);

     return () => clearTimeout(newTimer);

   },[searchTerm]);

  return <>
        <form>
            <input onChange={e => setSearchTerm(e.currentTarget.value)} type="text" placeholder="Unesite stavku za pretragu"/>
        </form>

        <>
           {searchResults && searchResults.map( product => (
            <p key={product.id}>{product.title}</p>
           ))}

        </>
  </>
}

export default SearchBar;