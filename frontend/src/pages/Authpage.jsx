import { useRecoilValue } from "recoil"
import LoginCard from "../components/loginCard"
import SignupCard from "../components/SignupCard"
import authScreenAtom from "../atoms/authAtom"


const Authpage = () => {
    const authScreenState = useRecoilValue(authScreenAtom);
    console.log(authScreenState);
    return<>{authScreenState === 'login' ? <LoginCard /> : <SignupCard />}</>
  return (
    <LoginCard />
  )
}

export default Authpage