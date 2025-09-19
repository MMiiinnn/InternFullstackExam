import { useRef, useState } from "react";
import "../styles/signUp.css";
import Button from "../components/Button";
import Input from "../components/Input";
import Header from "../components/Header";
import ConfirmEmail from "./ConfirmEmail";
import {useAuth} from "../context/contextProvider";

export default function SignUp() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState(null);

    const { signUp } = useAuth();
    const confirmEmailRef = useRef();

    const handleSignUp = (e) => {
        e.preventDefault();
        if (firstName.trim() === '' || lastName.trim() === '' || email.trim() === '' || password.trim() === '' || confirmPassword.trim()===''){
            setMessage("Please fill all the input!!");
            return;
        }

        if (password !== confirmPassword){
            setMessage("Doesn't match with password");
            return;
        }


        const result = signUp(firstName, lastName, email, password);
        if (result.success){
            setIsSubmitting(true);
            confirmEmailRef.current?.open();

        
        } else{
            setMessage(result.message);
        }
    }

    return <>
        {isSubmitting ? <ConfirmEmail ref={confirmEmailRef} email={email} onSubmitting={setIsSubmitting} /> : null}
        <div id="sign-up-page"> 
            <Header title="Create Account" />
            <form>
                <Input title="First name" inputType="text" onInput={(value)=>setFirstName(value)}  />
                <Input title="Last name" inputType="text" onInput={(value)=>setLastName(value)} />
                <Input title="Email" inputType="email" onInput={(value)=>setEmail(value)}   />
                <Input title="Password" inputType="password" onInput={(value)=>setPassword(value)} />
                <Input title="Confirm password" inputType="password" onInput={(value)=>setConfirmPassword(value)} />
                {<p className="message">{message}</p>}
                <Button type="submit" title="Create Account" onClick={handleSignUp} 
                    className="sign-up-button" 
                />
            </form>
        </div>
    </>
    
    
}