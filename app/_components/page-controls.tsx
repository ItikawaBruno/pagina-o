'use client'
const PageControl = ({count, perPage, handlePageChange}:{count:number, perPage:number, handlePageChange:Function}) => {

    const pageCount = Math.ceil(count/perPage)
    const pages = Array.from({ length: pageCount }, (_, i) => i + 1);

    return(
        <div className="w-max-[60px]  flex gap-2 p-1 bg-blue-500 rounded-md">
            {
                pages.map((page) => (
                    <div key={page} onClick={() => handlePageChange(page)} className="border-1 bg-[#ebe8e8] rounded-md w-[30px] flex justify-center items-center cursor-pointer hover:bg-blue-200">
                        {page}
                    </div>
                ))
            }
        </div>
    );
}

export default PageControl;