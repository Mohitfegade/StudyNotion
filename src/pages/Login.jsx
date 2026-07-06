
import Template from '../components/Template'
import loginImg from "../assets/loginImg.png";

const Login = ({setIsLoggedIn}) => {
  return (
      <Template
       title="WelCome Back"
       desc1="Build Skills for today, tomorrow and beyond"
       desc2="Education to future-proof your career"
       image={loginImg}
       formType="login"
       setIsLoggedIn={setIsLoggedIn}

      />
    
  )
}

export default Login
