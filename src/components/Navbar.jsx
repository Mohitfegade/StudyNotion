
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import "./Navbar.css";
import { toast } from "react-toastify";

const Navbar = (props) => {

let isLoggedIn =props.isLoggedIn;
let setIsLoggedIn=props.setIsLoggedIn;

  return (
    <div className="navbar">
      <div className="navbarlogodiv">
        <Link to="/">
          <img className="navbarlogo" src={logo}></img>
        </Link>
        <h2 className="logotext">Study Notion</h2>
      </div>

      <nav className="navhomeabtcondiv">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </nav>

      <div className="navLogSign">
        {!isLoggedIn &&
          <Link to="/login">
            <button>Login</button>
          </Link>
        }
        {!isLoggedIn &&
          <Link to="/signup">
            <button>SignUp</button>
          </Link>
        }
        {isLoggedIn &&
          <Link to="/">
            <button onClick={()=>{ setIsLoggedIn(false);
            toast.success("Logged Out");}
            }>Logout</button>
          </Link>
        }
        {isLoggedIn &&
          <Link to="/dashboard">
            <button>Dashboard</button>
          </Link>
        }
      </div>
    </div>
  );
};

export default Navbar;
