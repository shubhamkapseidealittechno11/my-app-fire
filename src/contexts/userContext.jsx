import {createContext , useState, useEffect} from 'react';
//
export const authContext = createContext();

export  function AuthProvider({children}){
 const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const login = (data)=>{
      localStorage.setItem('userInfo',JSON.stringify(data));
      setUser(data);
    }
    const getUserFromStorage = () => {
      const userInfo = localStorage.getItem('userInfo');
      if(userInfo){
        setUser(JSON.parse(userInfo));
        setLoading(false);
      }
    }
    const logout = ()=>{
      localStorage.removeItem('userInfo');
      setUser(null);
    }
    
    useEffect(()=>{
      getUserFromStorage();
    },[])

    return(
        <authContext.Provider value={{user, login, logout , loading}} >
            {children}
        </authContext.Provider>
    )

}