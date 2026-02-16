import { createContext, useContext, useState } from "react";


const BudgetContext = createContext(null);

function BudgetProvider({children}) {

    const defaultPreferences  = {

        budgetMode: true
    };



function toggleBudgetFilter () {

    const nuovePreferenze = {
        ...preferences,
        budgetMode: !preferences.budgetMode
    }

    setBudgetMode = (nuovePreferenze);
}


function budgetFilter () {

    return preferences.budgetMode ? "filtro budget attivo" : "filtro budget disattivato"

}
    const [preferences, setBudgetMode] = useState(defaultPreferences);

    const value = {preferences, toggleBudgetFilter, budgetFilter};

        return <BudgetContext.Provider value = {value}>{children}</BudgetContext.Provider>
    

    
}


function usePreferences() {

    const context = useContext(BudgetContext)
    return context;
    
}

export {BudgetProvider, usePreferences};













