import { Link } from "react-router-dom";

export function IshopeHome(){
    return(
        <div>
            <h2>Shopping Home</h2>
            <Link to="/register"> New Register</Link>
            <span>  </span>
            <Link to="/login">Existing user</Link>
        </div>
    )
}
