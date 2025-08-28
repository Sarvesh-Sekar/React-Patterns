import { data } from "../data";
import SearchBar from "./SearchBar";
import TweetList from "./TweetList";
import { useState } from "react";

export const TweetResults = () => {
  const [searchText, setSearchText] = useState("");
  const [filter, setFilter] = useState(false);

  return (
    <div>
      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
        filter={filter}
        setFilter={setFilter}
      />

      <TweetList tweets={data} filter={filter} searchText={searchText} />
    </div>
  );
};
