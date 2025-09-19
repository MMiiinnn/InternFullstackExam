import { createContext, useState, useContext } from "react";
import { mockDataUser } from "../data/mockDataUser.js";

const AuthContext = createContext({
  user: null,
  signUp: () => {},
  login: () => {},
  logout: () => {}
});

export const ContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(mockDataUser);

  const signUp = ({ firstName, lastName, email, password }) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const checkExistingUser = users.some((user => (user.email === email)));

    if (checkExistingUser){
      return { success: false, message: "This email already exist."}
    }

    if(emailRegex.test(email)){
      return { success: false, message: "Please enter valid email."}
    }


    if (password.length <= 6){
      return { success: false, message: "Password must longer than 6 letter."}
    }

    const newUser = { id: users.length + 1, firstName, lastName, email, password, active: true };
    setUsers([...users, newUser]);
    return { success: true, message: "Sign up successfull."}
  }
  
  const login = ({ email, password }) => {
    const findUser = users.find((user)=>(
      user.email === email && user.password ===password
    ))
    
    if(findUser){
      setUser(findUser);
      return { success: true, message: "Sign in successfull."}
    }else{
      return { success: false, message: "Email or password invalid."}
    }
    
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signUp, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);