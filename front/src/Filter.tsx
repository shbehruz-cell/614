function Filter() {
    return <div className="w-[326px] rounded-lg bg-[#1A1D1F] p-5 flex flex-col gap-6">
        <div className="flex flex-row items-center justify-between">
            <h3 className="text-[18px] font-medium text-[#FCFCFC]">Filter</h3>
            <p className="text-[16px] text-[#1C92E0]">Tozalash</p>
        </div>

        <div className="flex flex-col gap-4">
            <p className="text-[12px] font-medium uppercase tracking-[0.72px] text-[#F7F9FA]/60">Tilni tanlang:</p>
            <div
                className="w-[286px] h-[54px] rounded-lg border border-[#232627] bg-[#15181A] px-4 flex flex-row items-center justify-between">
                <p className="text-[16px] font-medium text-white">O‘zbek</p>
                <img className="w-6 h-6 rotate-90" src="/chevron.svg" alt="icon"/>
            </div>
        </div>

        <div className="flex flex-col gap-4">
            <p className="text-[12px] font-medium uppercase tracking-[0.72px] text-[#F7F9FA]/60">Darajani tanlang:</p>
            <div
                className="w-[286px] h-[54px] rounded-lg border border-[#232627] bg-[#15181A] px-4 flex flex-row items-center justify-between">
                <p className="text-[16px] font-medium text-white">Barchasi</p>
                <img className="w-6 h-6 rotate-90" src="/chevron.svg" alt="icon"/>
            </div>
        </div>

        <div className="flex flex-col gap-4">
            <p className="text-[12px] font-medium uppercase tracking-[0.72px] text-[#F7F9FA]/60">Kategoriya:</p>
            <div
                className="w-[286px] h-[54px] rounded-lg border border-[#232627] bg-[#15181A] px-4 flex flex-row items-center justify-between">
                <p className="text-[16px] font-medium text-white">Barchasi</p>
                <img className="w-6 h-6 rotate-90" src="/chevron.svg" alt="icon"/>
            </div>
        </div>

        <div className="flex flex-col gap-4">
            <p className="text-[12px] font-medium uppercase tracking-[0.72px] text-[#F7F9FA]/60">Reyting:</p>
            <div
                className="w-[286px] h-14 rounded-lg border border-[#232627] bg-[#15181A] flex flex-row items-center justify-center gap-4">
                <img className="w-10 h-10" src="/star-empty.svg" alt="star"/>
                <img className="w-10 h-10" src="/star-empty.svg" alt="star"/>
                <img className="w-10 h-10" src="/star-empty.svg" alt="star"/>
                <img className="w-10 h-10" src="/star-empty.svg" alt="star"/>
                <img className="w-10 h-10" src="/star-empty.svg" alt="star"/>
            </div>
        </div>
    </div>
}

export default Filter;
