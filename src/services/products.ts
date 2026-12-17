import type { IProduct } from "../types";
import api from "./api";

import {
  useQuery,
  type UseQueryResult,
} from '@tanstack/react-query'

interface IParams {
    sort: string
    searchVal: string
    limit: number
    offset: number
}

export const useGetProducts = ({sort, searchVal, limit, offset}: IParams)=>{
    return useQuery({
        queryKey: ['products', sort, searchVal, limit, offset],
        queryFn: ()=> api.get(`/products?ordering=${sort}&search=${searchVal}&offset=${offset}&limit=${limit}`),
        select: (response)=> response.data
    })
}

export const useGetProductById = (id: string | undefined): UseQueryResult<IProduct> =>{
    return useQuery({
        queryKey: ['single', id],
        queryFn: ()=> api.get(`/products/${id}`),
        select: (response)=> response.data
    })
}