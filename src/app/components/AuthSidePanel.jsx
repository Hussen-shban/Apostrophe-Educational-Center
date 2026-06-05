import React from 'react'

const AuthSidePanel =  ({ title, paragraph, btn ,onBtnClick}) => {
    return (
        <div className='w-[500px] h-[400px] overflow-hidden 
          max-sm:h-[70%] max-sm:w-screen
        '>
            <div className='linerg w-full h-full relative
            rounded-bl-[120px]  rounded-tr-[200px] flex items-center justify-center flex-col
            gradient  gap-7

          
            '>
                <div className='flex items-center justify-center flex-col'>
                    <div className='bg-white  w-fit p-3 rounded-full'>
                        <img
                            className='w-10 '
                            src="/svgs/fire.svg" alt="" />


                    </div>
                    <p className='mt-1 text-center'>hussenshban</p>
                </div>

                <div className='max-sm:hidden'>
                    <h1 className='text-4xl font-semibold text-center mb-2'>
                       {title}
                    </h1>
                    <p className='text-center'>{paragraph}</p>
                </div>

                <button 
                onClick={onBtnClick}
                className=' border-[1px] cursor-pointer border-[#fff] border rounded-full w-[50%] p-1 font-bold
                 hover:bg-white hover:text-[#4A8F71] transition-all
                 max-sm:hidden
                '>
                    {btn}
                </button>

                <p className='text-sm
                max-sm:hidden
                '>Your journey starts here</p>




            </div>


        </div>
    )
}

export default AuthSidePanel