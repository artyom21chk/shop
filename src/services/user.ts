import type { ILogin, IRegister } from "../types";
import api from "./api";

import {
    useQuery,
    useMutation,
} from '@tanstack/react-query'

export const useRegisterMutation = () => {
    return useMutation({
        mutationFn: (data: IRegister) => api.post('/auth/register', data)
    })
}

export const useLoginMutation = () => {
    return useMutation({
        mutationFn: (data: ILogin) => api.post('/auth/login', data),
        onSuccess: ({ data }) => {
            localStorage.setItem('access_token', data.access)
            localStorage.setItem('refresh_token', data.refresh)
            // console.log(data);
        }
    })
}

export const useCurrentUser = () => {
    const accessToken = localStorage.getItem('access_token')
    return useQuery({
        queryKey: ['current'],
        queryFn: () => api.get('/auth/users/profile'),
        enabled: !!accessToken,
        select: (response) => response.data
    })
}

interface IProfileInfo {
    id: number
    username: string,
    email: string,
    password: string
}

export const useProfileInfoMutation = () => {
    return useMutation({
        mutationFn: (data: IProfileInfo) =>{ 
            const {id, username, email, password} = data
            return api.put(`/auth/users/${id}/update`, {username, email, password})
        },        
    })
}

interface IProfileAvatar {
    id: number,
    avatar: FormData
}

export const useProfileAvatarMutation = () => {
    return useMutation({
        mutationFn: (data: IProfileAvatar) =>{ 
            const {id, avatar} = data
            return api.put(`/auth/users/${id}/update/avatar`, avatar)
        },        
    })
}