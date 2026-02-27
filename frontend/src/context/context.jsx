
import { createContext } from "react";
import { useState } from "react";
export const AppContext = createContext()

const AppProvider = ({ children }) => {
    const [show, setshow] = useState(false);
    const [open, setOpen] = useState(false);
    return (
        <AppContext.Provider value={{ show, setshow, open, setOpen}}>
            {children}
        </AppContext.Provider>
    )
}
export default AppProvider 