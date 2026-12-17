import { useEffect } from "react"
import { Outlet, useNavigate } from "react-router"
import { Paths } from "../routes/paths"
import { useCurrentUser } from "../services/user"
import userStore from "../store/userStore"

const PrivateRote = () => {
    const { setUser } = userStore()
    const navigate = useNavigate()
    const accessToken = localStorage.getItem('access_token')
    const {data} = useCurrentUser();
    useEffect(()=>{
        if(data) {
            setUser(data)
        }
    }, [data])
    // console.log(data);
    useEffect(()=>{
        if (!accessToken) {
            navigate(Paths.login)
        }
    }, [accessToken])
  return (
    <Outlet/>
  )
}

export default PrivateRote