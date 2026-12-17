import { useEffect, type FC, type ReactNode } from "react"
import User from "../components/User/User"
import cartStore from "../store/cartStore"

interface IUserLayoutProps {
    children: ReactNode
}

const UserLayout: FC<IUserLayoutProps> = ({children}) => {
  const {cart} = cartStore();
  useEffect(()=>{
    const str = JSON.stringify(cart);
    localStorage.setItem('cart', str)
  }, [cart])
  return (
    <div className="layout">
        <User/>
        <div className="container">
            {children}
        </div>
    </div>
  )
}

export default UserLayout