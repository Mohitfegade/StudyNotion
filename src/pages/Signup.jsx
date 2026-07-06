
import Template from '../components/Template'
import SignUpImg from "../assets/signUpImg.png";
const Signup = ({setIsLoggedIn}) => {
  return (
     <Template
       title="Join Study Notion"
       desc1="Build Skills for today, tomorrow and beyond"
       desc2="Education to future-proof your career"
       image={SignUpImg}
       formType="signup"
       setIsLoggedIn={setIsLoggedIn}

      />
  )
}

export default Signup;
