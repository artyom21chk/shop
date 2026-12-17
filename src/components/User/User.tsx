import { NavLink } from 'react-router'
import { Paths } from '../../routes/paths'
import { cartIcon, logoutIcon, menuIcon, productImg, userIcon, userPhoto } from '../../utils'
import s from './user.module.scss'
import CustomBtn from '../UI/CustomBtn'
import userStore from '../../store/userStore'
import UserSkeleton from './UserSkeleton'
import cartStore from '../../store/cartStore'

const links = [
  {url: Paths.menu, name: 'Меню', icon: menuIcon},
  {url: Paths.cart, name: 'Корзина', icon: cartIcon},
  {url: Paths.profile, name: 'Профиль', icon: userIcon},
]

const User = () => {
  const { logout, user } = userStore()
  const {cart} = cartStore();
  const total = cart.reduce((acc, elem)=>{
    return acc + elem.amount
  }, 0)
  const logoutUser = ()=>{
    logout();
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
  }
  const userImg = user && user.avatar ? import.meta.env.VITE_IMG_URL + user.avatar : userPhoto; 
  return (
    <div className={s.user}>
      {
        user 
        ? 
        <>
          <div className={s.user__info}>
              <img src={userImg} alt="" className={s.user__img} />
              <h3 className={s.user__name}>{user.username}</h3>
              <p className={s.user__email}>{user.email}</p>
          </div>
          <ul className={s.user__menu}>
            {
              links.map((elem)=>(
                <li key={elem.url}>
                  <NavLink to={elem.url} className={s.user__link}>
                    <img src={elem.icon} alt="" />
                    {elem.name}
                    {
                      elem.url == Paths.cart && total ? <span>{total}</span> : ''
                    }
                  </NavLink>
                </li>
              ))
            }
          </ul>
          <CustomBtn onClick={logoutUser} icon={logoutIcon} text='Выйти' width={117}/>
        </>
        :
        <UserSkeleton/>
      }
    </div>
  )
}

export default User