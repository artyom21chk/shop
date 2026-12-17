import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { ICartProduct, IProduct } from '../types'
import calcTotalPrice from '../utils/calcTotalPrice';
const str = localStorage.getItem('cart');
const data: ICartProduct[] | [] = str ? JSON.parse(str) : [];
const total = calcTotalPrice(data)

interface ICartStore {
    cart: ICartProduct[],
    addToCart: (product: IProduct)=>void,
    totalPrice: number,
    minusItem: (id: number)=>void,
    removeItem: (id: number) => void
}
// [{},{},{},{}] = {},{},{},{}
// [{},{},{},{}, {}]
const cartStore = create<ICartStore>()(
    devtools((set) => ({
       cart: data,
       addToCart: (product)=>{
        set((state)=>{
            const {cart} = state;
            const find = cart.find((elem)=> elem.id == product.id);
            let newCart = [];
            if (find) {
                newCart = cart.map((elem)=>(
                        elem.id == product.id ? {...elem, amount: elem.amount + 1} : elem
                    ))
            } else {
                newCart = [...cart, {...product, amount: 1}]                
            }
            
            return {cart: newCart, totalPrice: calcTotalPrice(newCart)}
        })
       },
       minusItem: (id)=>{
        set((state)=>{
            const {cart} = state;
            const newCart = cart.map((elem)=>(
                elem.id == id && elem.amount && elem.amount > 1 
                ? 
                {...elem, amount: elem.amount - 1}
                :
                elem
            ))
            return {cart: newCart, totalPrice: calcTotalPrice(newCart)}
        })
       },
       removeItem: (id)=>{
        set((state)=>{
            const {cart} = state;
            const newCart = cart.filter((elem)=> elem.id != id);
            return {cart: newCart, totalPrice: calcTotalPrice(newCart)}
        })
       },
       totalPrice: total
    })),
)

export default cartStore;