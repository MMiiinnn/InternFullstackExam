import "../styles/button.css";

export default function Button({ onClick, title, ...props }) {
    return <button id="button" onClick={onClick} {...props} >
        {title}
    </button>;
}