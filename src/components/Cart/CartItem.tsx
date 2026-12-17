import type { FC } from 'react'
import { closeIcon, productImg } from '../../utils'
import s from './cart.module.scss'
import type { ICartProduct, IProduct } from '../../types'
import cartStore from '../../store/cartStore'
import { Bounce, toast } from 'react-toastify'

const CartItem: FC<ICartProduct> = ({ image, title, price, amount, id }) => {
    const { addToCart, minusItem, removeItem } = cartStore()
    const remove = () => {
        removeItem(id);
        toast.error(title + ' - продукт удален', {
            position: "top-left",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Bounce,
        });
    }
    return (
        <div className={s.cart__item}>
            <div className={s.cart__info}>
                <img src={image} alt="" className={s.cart__img} />
                <h3 className={s.cart__name}>{title}</h3>
                <p className={s.cart__price}>{price} ₽</p>
            </div>
            <div className={s.cart__controls}>
                <button onClick={() => { minusItem(id) }} className={s.cart__minus}>–</button>
                <span className={s.cart__amount}>{amount}</span>
                <button onClick={() => { addToCart({ id } as IProduct) }} className={s.cart__plus}>+</button>
                <button onClick={remove} className={s.cart__del}>
                    <img src={closeIcon} alt="" />
                </button>
            </div>
        </div>
    )
}

export default CartItem