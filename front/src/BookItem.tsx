import {useState} from "react";

interface BookItemProps {
    level?: string
}

function BookItem({title, image, langCode, rating, price, newPrice, level, category, author}) {
    const [isActive, setActive] = useState(false)
    return <>
        <div className="w-[676px] h-[217px] rounded-[12px] bg-[#1A1D1F] flex flex-row">
            <div className='relative w-[132px] h-[177px] shrink-0 rounded-[8px] overflow-hidden ml-5 mt-5 mb-5'>
                <img className='w-full h-full object-cover' src={image} alt="image"/>
                <div
                    className="absolute top-[8px] left-[8px] items-center justify-center flex flex-row w-[53px] h-[29px] rounded-md bg-[#0B141899]/60 border border-[#F7F9FA29]/16">
                    <img className="w-4 h-4" src="/star.svg" alt=""/>
                    <p className="font-medium tetx-[14px] text-[#F7F9FA] ">{rating}</p>
                </div>
                <div
                    className="absolute bottom-[8px] left-[8px] items-center justify-center flex w-[32px] h-[22px] rounded-[4px] border border-[#696969] bg-[#1A1D1F] ml-2">
                    <p className="text-[#FDFAD9] font-medium">{langCode}</p>
                </div>
            </div>
            <div className="flex-1 flex flex-col ml-4 mr-5">
                <h2 className="font-bold text-white mt-[26px] ">{title}</h2>
                {newPrice ? (
                    <div className="mt-[9px]">
                        <p className="text-[12px] text-[#F7F9FA]/60 line-through decoration-red-500">
                            {price} uzs
                        </p>
                        <p className="text-[16px] font-bold text-[#82CC27]">
                            {newPrice} uzs
                        </p>
                    </div>
                ) : (
                    <p className="text-[16px] font-bold text-[#82CC27]">
                        {price} uzs
                    </p>
                )}
                <div className="flex flex-row gap-3 items-center mt-[9px]">
                    <div className="flex flex-row gap-0.5">
                        <img src="/level.svg" alt="icon"/>
                        <p className="text-[#F7F9FA99]/60 font-normal">{level}</p>
                    </div>
                    <div className="w-px h-5 bg-[#3D4549]"></div>
                    <div className="flex flex-row gap-0.5">
                        <img src="/category.svg" alt="icon"/>
                        <p className="text-[#F7F9FA99]/60 font-normal">{category}</p>
                    </div>
                    <div className="w-px h-5 bg-[#3D4549]"></div>
                    <div className="flex flex-row gap-0.5">
                        <img src="/author.svg" alt="icon"/>
                        <p className="text-[#F7F9FA99]/60 font-normal">{author}</p>
                    </div>
                </div>
                <div className="flex flex-row items-end justify-between w-full mt-6">
                    <button
                        className={`flex flex-row ${isActive ? 'bg-[#FFFFFF1A]' : 'bg-[#1C92E0]'} items-center justify-center w-[198px] h-10 rounded-lg gap-[10px] cursor-pointer`}
                        onClick={() => setActive(!isActive)}
                    >
                        <img src="/cart.svg" alt="icon" />
                        <h3 className="text-white font-medium text-[14px]">
                            {isActive ? 'Savatchada' : 'Savatchaga'}
                        </h3>
                    </button>

                    <button className="cursor-pointer mb-[8px]">
                        <img className="w-6 h-6" src="/like.svg" alt="icon" />
                    </button>
                </div>
            </div>

        </div>
    </>
}

export default BookItem;
