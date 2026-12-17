import cartStore from '../../store/cartStore'
import s from './cart.module.scss'
import CartItem from './CartItem'

const CartBlock = () => {
    const {cart, totalPrice} = cartStore()
  return (
    <div className={s.cart}>
        <h2 className={s.cart__title}>Корзина</h2>
        <div className={s.cart__list}>
            {
                cart && cart.map((elem)=>(
                    <CartItem key={elem.id} {...elem}/>                    
                ))
            }
        </div>
        <div className={s.cart__sum}>
            <p>Итог</p>
            <h3>
                {totalPrice} <span>₽</span>
            </h3>
        </div>
    </div>
  )
}

export default CartBlock