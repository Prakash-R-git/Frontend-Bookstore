import React, { createContext, useState } from 'react'
// 1 crevte context
export const searchContext = createContext("")


function SearchContextShare({children}) {

    // global state 
    const [searchKey,setSearchKey]=useState("")

  return (
    // provide context using provider
    <searchContext.Provider value={{searchKey,setSearchKey}}>
        {
            children
        }
    </searchContext.Provider>
    
  )
}

export default SearchContextShare