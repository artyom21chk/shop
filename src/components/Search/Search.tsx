import React, { useState } from 'react'
import { searchclose, searchIcon } from '../../utils'
import s from './search.module.scss'
import productStore from '../../store/productStore'

const Search = () => {
  const [search, setSearch] = useState('')
  const {setSearchVal} = productStore()
  const confirm = (event: React.FormEvent)=>{
    event.preventDefault()
    setSearchVal(search)
  }
  
  const reset = ()=>{
    setSearch('')
    setSearchVal('')
  }
  return (
    <form action="" className={s.search} onSubmit={confirm}>
      <button className={s.search__btn}>
        <img src={searchIcon} alt="" />
      </button>
      <input 
        value={search}
        onChange={(event)=>{setSearch(event.target.value)}}
        type="text" 
        className={s.search__input} 
        placeholder='Введите блюдо или состав' 
      />
      {
        search && <img onClick={reset} src={searchclose} alt="" className={s.search__clear} />
      }
    </form>
  )
}

export default Search