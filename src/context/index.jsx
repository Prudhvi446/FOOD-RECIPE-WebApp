import React, { createContext ,useState} from 'react'
import { useNavigate } from 'react-router-dom';

export const GlobalContext = createContext(null)

const GlobalState = ({ children }) => {

  const [searchParam, setSearchParam] = useState("");
  const [loading, setLoading] = useState(false);
  const [recipeList, setRecipeList] = useState([]);
  const [recipeDetailsData, setRecipeDetailsData] = useState(null);
  const [favoritesList, setFavoritesList] = useState([])

  const navigate = useNavigate()

  async function handleSubmit(e) {

    e.preventDefault()
    setLoading(true)
    try{
      const response= await fetch(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${searchParam}`)
      const data = await response.json()
      console.log(data);
      
      if(data?.data?.recipes){
        setRecipeList(data?.data?.recipes)
        setLoading(false)
        setSearchParam("")
        navigate('/')
      }
    }
    catch(e){
      console.log(e);
      setLoading(false)
      setSearchParam("")
      
    }
    
  }

  function handleAddToFavorite(e){
    if (!e || !e.id) return; 
    let copy=[...favoritesList]
    const index=copy.findIndex(item => item.id===e.id)
    if(index===-1){
      copy.push(e)
    }
    else{
      copy.splice(index,1)
    }
    setFavoritesList(copy)
  }


  return (
     <GlobalContext.Provider
      value={{
        searchParam,
        loading,
        recipeList,
        setSearchParam,
        handleSubmit,
        recipeDetailsData,
        setRecipeDetailsData,
        handleAddToFavorite,
        favoritesList
      }}
    >
      {children}
    </GlobalContext.Provider>
  )
}

export default GlobalState