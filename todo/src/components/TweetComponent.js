export default function TweetComponent({
  tweets,
  category,
  filter,
  searchText,
}) {
  const tweetData = tweets.filter(
    (tweet) =>
      tweet.category === category &&
      tweet.text.includes(searchText) &&
      tweet.isLocal === filter
  );


  return (
    !!tweetData?.length && (
      <div className="flex flex-col items-center justify-center gap-y-4">
        <div className="flex flex-col itemss-center justify-center gap-y-4">
            {tweetData && <div className="text-3xl">{category}</div>}
          {tweetData?.map((tweet,index) => {
            return (
              <>
              
                <div className="flex flex-col items-center justify-center gap-x-4 border-2 border-black p-2 h-[15vh] w-[300px]">
                  <div className="text-sm">{tweet.text}</div>
                  <div className="text-sm">
                    {tweet.isLocal ? "Local" : "Not Local"}
                  </div>
                  <div className="text-sm">{tweet.retweets}</div>
                </div>
              </>
            );
          })}
        </div>
      </div>
    )
  );
}
