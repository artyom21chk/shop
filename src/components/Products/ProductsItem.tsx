import type { FC } from 'react'
import { basketIcon, starIcon } from '../../utils'
import s from './Products.module.scss'
import type { IProduct } from '../../types'
import { Link } from 'react-router'
import { Paths } from '../../routes/paths'
import cartStore from '../../store/cartStore'
import { Bounce, toast } from 'react-toastify'

const ProductsItem: FC<IProduct> = (data) => {
    const { image, price, rating, title, description, id } = data
    const { cart, addToCart } = cartStore();
    const addToCartHandel = () => {
        if (data) {
            addToCart(data)
            toast.success('Товар добавлен в корзину', {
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
    }
    console.log(cart);
    return (
        <div className={s.products__item}>
            <Link to={Paths.product + id}>
                <img src={image} alt="" className={s.products__img} />
            </Link>
            <p className={s.products__price}>
                {price} <span>₽</span>
            </p>
            <button onClick={addToCartHandel} className={s.products__btn}>
                <img src={basketIcon} alt="" />
            </button>
            <p className={s.products__rating}>
                {rating}
                <img src={starIcon} alt="" />
            </p>
            <h3 className={s.products__name}>{title}</h3>
            <p className={s.products__desc}>{description}</p>
        </div>
    )
}

export default ProductsItem