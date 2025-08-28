import TweetComponent from "./TweetComponent";
export default function TweetList({ tweets ,filter,searchText}) {
  const catgeories = tweets.map((tweet) => tweet?.category);
  const uniqueCategories = [...new Set(catgeories)];

  return (
    <div className="flex flex-col border-2">
      {uniqueCategories?.map((category) => {
        return <TweetComponent tweets={tweets} category={category}  filter={filter} searchText={searchText} />;
      })}
    </div>
  );
}
