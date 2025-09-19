import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/contextProvider";

import Button from "../components/Button";
import Input from "../components/Input";
import Header from "../components/Header";

import "../styles/loginPage.css";

export default function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [userInfo, setUserInfo] = useState({
        email: "",
        password: ""
    });
    const [message, setMessage] = useState(null);

    const handleLogin = (e) => {
        e.preventDefault();
        const result = login(userInfo);

        if (result.success){
            navigate("/dashboard");
        }else{
            setMessage(result.message);
        }
    }

    return <div id="login-page">
         <Header title="Log in" />
        <form>
            <Input title="Email" inputType="email" onInput={e => setUserInfo({ ...userInfo, email: e })} />
            <Input title="Password" inputType="password" onInput={e => setUserInfo({ ...userInfo, password: e })} />
            <Button type="submit" title="Login" onClick={handleLogin} disabled={!userInfo.email || !userInfo.password} className="login-button" />
        </form>
        {<p className="message">{message}</p>}
        <div className="footer">
            <p>Don't have account?</p>
            <Link to="/sign-up" className="sign-up-link">Sign Up</Link>
        </div>
    </div>
}