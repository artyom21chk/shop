import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface IProductStore {
    sort: string,
    setSort: (val: string)=>void,
    searchVal: string
    setSearchVal: (val: string)=>void,
    currentPage: number,
    setCurrentPage: (val: number)=>void,
    limit: number,
    offset: number,
    setOffset: (val: number)=>void
}

const productStore = create<IProductStore>()(
    devtools((set) => ({
        sort: '',
        setSort: (val)=>{set({sort: val})},
        searchVal: '',
        setSearchVal: (val)=>{set({searchVal: val})},
        currentPage: 0,
        setCurrentPage: (val)=>{set({currentPage: val})},
        limit: 8,
        offset: 0,
        setOffset: (val)=>{set({offset: val})}
    })),
)

export default productStore;