import logo from "../assets/image.png";
import "../styles/header.css";

export default function Header({title}) {
    return <>
        <div className="header">
            <img src={logo} alt="logo" width="50" />
            <h1 style={{fontWeight: '300'}}>synode</h1>
        </div>
        <h2>{title}</h2>
    </>
}