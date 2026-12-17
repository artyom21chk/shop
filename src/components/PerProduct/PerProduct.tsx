import { Link, useParams } from 'react-router'
import s from './per-product.module.scss'
import { Paths } from '../../routes/paths'
import CustomBtn from '../UI/CustomBtn'
import { basketIcon, productImg, starIcon } from '../../utils'
import { useGetProductById } from '../../services/products'
import PerProductSkeleton from './PerProductSkeleton'
import cartStore from '../../store/cartStore'
import { Bounce, toast } from 'react-toastify';

const PerProduct = () => {
  const { id } = useParams();
  const { data } = useGetProductById(id)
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

  return data ? (
    <div className={s.product}>
      <div className={s.product__nav}>
        <Link className={s.product__link} to={Paths.menu}>{'<'}</Link>
        <h2 className={s.product__title}>{data.title}</h2>
        <CustomBtn onClick={addToCartHandel} className={s.product__btn} text='В корзину' width={143} icon={basketIcon} />
      </div>
      <div className={s.product__content}>
        <img src={data.image} alt="" className={s.product__img} />
        <div>
          <div className={s.product__card}>
            <h3>Цена</h3>
            <p>{data.price} <span>₽</span></p>
          </div>
          <div className={s.product__card}>
            <h3>Рейтинг</h3>
            <div className={s.product__rating}>
              {data.rating}
              <img src={starIcon} alt="" />
            </div>
          </div>
          <p className={s.product__desc}>{data.description}</p>
        </div>
      </div>
    </div>
  ) : <PerProductSkeleton />
}

export default PerProduct