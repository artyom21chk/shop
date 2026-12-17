import type { ICartProduct } from "../types"

const calcTotalPrice = (carts: ICartProduct[] | []): number => {
    const total = carts.reduce((acc, elem) => {
        return acc + +elem.price * elem.amount
    }, 0)
    return +total.toFixed(2)
}
export default calcTotalPrice