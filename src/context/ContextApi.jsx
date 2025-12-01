import React,{useState, createContext} from 'react'

export const ContextApi = createContext();

function ContextProvider({children}) {

    const[theme,setTheme] = useState("light");

    const ToggleTheme = () => {
        if(theme==='light'){
            setTheme('dark')
        }else{
            setTheme('light')
        }
    }
  return (
   
    <ContextApi.Provider value={{theme,ToggleTheme}}>
        {children}
    </ContextApi.Provider>
  )
}

export default ContextProvider