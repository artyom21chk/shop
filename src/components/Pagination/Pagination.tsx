import type { FC } from 'react';
import s from './pagination.module.scss'
import ReactPaginate from 'react-paginate';

interface IPaginationProps {
    totalCount: number,
    changePage: (num: number)=>void,
    currentPage: number,
    limit: number
}

const Pagination: FC<IPaginationProps> = ({totalCount, changePage, limit, currentPage}) => {
    const ReactPaginateComponent = (ReactPaginate as unknown as { default: typeof ReactPaginate }).default
    const total = Math.ceil( totalCount / limit )
  return (
    <ReactPaginateComponent
        breakLabel="..."
        nextLabel=">"
        onPageChange={(page)=>{changePage(page.selected);}}
        className={s.pagination}
        activeLinkClassName={s.active}
        pageRangeDisplayed={3}
        pageCount={total}
        forcePage={currentPage}
        previousLabel="<"
      />
  )
}

export default Pagination