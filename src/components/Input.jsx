// import { useState } from "react";
import "../styles/input.css";

export default function Input({ title, inputType, onInput }) {
    function handleChange(e) {
        onInput(e.target.value);
    }

    return <div id="input-field">
        <label>{title}</label>
        <input 
            type={inputType} 
            required 
            onChange={handleChange} 
        />
    </div>
}
