import { useState } from 'react';
import Select, { type SingleValue } from 'react-select';
import productStore from '../../store/productStore';

interface IOption {
  value: string,
  label: string
}

const options: IOption[] = [
  { value: 'price', label: 'По цене' },
  { value: 'rating', label: 'По рейтингу' },
  { value: 'title', label: 'По названию' },
];

const Sort = () => {
  const [selected, setSelected] = useState<IOption | null>(null);
  const {setSort} = productStore()
  const handleChange = (selectedOption: SingleValue<IOption>)=>{
    setSelected(selectedOption)
    if (selectedOption) {
      setSort(selectedOption.value);      
    }
  }
  return (
    <Select
      value={selected}
      onChange={handleChange}
      options={options}
      placeholder='Сортировать по:'
    />
  )
}

export default Sort