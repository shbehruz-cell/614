function SearchBar({search, setSearch}) {
    return <div
        className="w-[676px] h-[52px] rounded-lg border border-[#232627] bg-[#15181A] px-4 flex flex-row items-center gap-1.5">
        <img className="w-6 h-6" src="/search-input.svg" alt="icon"/>
        <input
            className="flex-1 bg-transparent text-[16px] font-medium text-white placeholder:text-white/40 outline-none"
            placeholder="Izlash"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />
    </div>
}

export default SearchBar;