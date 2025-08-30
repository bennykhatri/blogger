import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Pagination = () => {
  const {currentPage, handlePageChange, totalPages} = useContext(AppContext);
  return (
    <>
      <div className='w-[50%] h-full flex justify-between mt-5'>
        <div className='flex gap-5'>
          {
            currentPage > 1 &&
              (<button onClick={() => handlePageChange(currentPage-1)}>
              Previous
            </button>)
          }
          {
            currentPage < totalPages && (
              <button onClick={() => handlePageChange(currentPage+1)}>Next</button>
            )
          }
        </div>
        <div>
            <p>
          Page {currentPage} of {totalPages}
        </p>
        </div>
      </div>
    </>
  )
}

export default Pagination
