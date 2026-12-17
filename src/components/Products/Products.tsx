import { useGetProducts } from '../../services/products'
import productStore from '../../store/productStore'
import type { IProduct } from '../../types'
import Pagination from '../Pagination/Pagination'
import Search from '../Search/Search'
import Sort from '../Sort/Sort'
import s from './Products.module.scss'
import ProductsItem from './ProductsItem'
import ProductSkeleton from './ProductSkeleton'

const Products = () => {
    const {sort, searchVal, currentPage, setCurrentPage, limit, offset, setOffset} = productStore()
    const {data} = useGetProducts({sort, searchVal, limit, offset})
    const products = data && data.results.map((elem: IProduct)=>(
                    <ProductsItem key={elem.id} {...elem}/>
                ))
    const skeletons = [...Array(8)].map((_, index)=>(<ProductSkeleton key={index}/>))
    
    const changePage = (num: number)=>{
        setCurrentPage(num);
        setOffset(num * limit)
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        })
    }
    console.log(data);
  return (
    <div className={s.products}>
        <div className={s.products__filter}>
            <h1 className={s.products__title}>Меню</h1>
            <Sort/>
            <Search/>
        </div>
        <div className={s.products__list}>
            {
                data 
                ? 
                products 
                : 
                skeletons
            }
        </div>
        {
            data && <Pagination limit={limit} currentPage={currentPage} changePage={changePage} totalCount={data.count}/>            
        }
    </div>
  )
}

export default Products