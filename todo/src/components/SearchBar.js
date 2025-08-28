export default function SearchBar({
  searchText,
  setSearchText,
  filter,
  setFilter,
}) {
  return (
    <div className="flex flex-col items-center justify-center m-2 border-2 border-black h-[15vh] w-full">
      <div className="flex flex-col gap-y-4 ">
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="border-2 border-black p-2 h-[30px] w-[300px]"
        />
        <div className="flex flex-row gap-x-2 items-center justify-center border-2 border-black">
          <div>
            <input
              type="checkbox"
              value={filter}
              onChange={() => setFilter(!filter)}
            />
          </div>

          <div className = "text-sm">Tick the box to filter to Local Location </div>
        </div>
      </div>
    </div>
  );
}
