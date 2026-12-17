import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { IUser } from '../types'

interface IUserStore {
    user: null | IUser
    setUser: (val: IUser) => void
    logout: ()=>void
}

const userStore = create<IUserStore>()(
    devtools((set) => ({
        user: null,
        setUser: (val)=> set({ user: val}),
        logout: ()=> set({user: null})
    })),
)

export default userStore;