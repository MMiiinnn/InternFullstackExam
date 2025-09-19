import { useRef, useImperativeHandle, forwardRef } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";

import "../styles/confirmEmail.css";
import Button from "../components/Button";
import Header from "../components/Header";


const ConfirmEmail = forwardRef( function ConfirmEmail({email, onSubmitting}, ref) {
    const navigate = useNavigate();
    const dialogRef = useRef();
    useImperativeHandle(ref, () => ({
        open: () => dialogRef.current?.showModal(),
    }));

    const handleClose = () => {
        onSubmitting(false);
        navigate("/");
    }

    return createPortal( 
        <dialog ref={dialogRef} id="confirm-email-dialog">
            <Header title="Please confirm your email address" />
            <ul>
                <li>We are sent a confirmation link to: {email}</li>
                <li>Confirmation email may take up to 5 minutes to appear in your inbox.</li>
                <li>Please confirm through the link in the email to create your account.</li>
            </ul>
            <Button title="Resends email" className="confirm-button" onClick={handleClose} />
        </dialog>, document.querySelector("#modal-root"));
    })

export default ConfirmEmail;