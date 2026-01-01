import React from 'react'
import { createContext, useState } from "react";

//createContext
export const ThemeContext=createContext();



const ThemeProvider = ({children}) => {
  const[theme,setTheme]=useState("light");
  //function to change the theme
  const toggleTheme=()=>{
     setTheme(theme==="light"?"dark":"light");
  }
  return (
     <ThemeContext.Provider value={{theme,toggleTheme}}>
            {children}  
            {/* All children component can access */}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider