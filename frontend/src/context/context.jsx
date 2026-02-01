import { useEffect } from "react";
import { createContext } from "react";
import { useState } from "react";
export const AppContext = createContext()

const AppProvider = ({ children }) => {
    const [show, setshow] = useState(false);
    return (
        <AppContext.Provider value={{ show, setshow}}>
            {children}
        </AppContext.Provider>
    )
}
export default AppProvider