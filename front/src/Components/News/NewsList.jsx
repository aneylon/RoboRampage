import { useEffect } from "react";
import useFetch from "../../Hooks/useFetch";
import NewsListItem from "./NewsListItem";
import NewsItem from "./NewsItem";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { NavLink } from "react-router";
import AddNews from "./AddNews";

const NewsList = () => {
  const { request, data, loading, error } = useFetch();

  // TODO : how to get around this?

  useEffect(() => {
    request("http://localhost:4200/news");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <h1>News List!</h1>
      <AddNews />
      {loading && (
        <div>
          <h2>
            <Skeleton />
          </h2>
          <p>
            <Skeleton count={3} />
          </p>
        </div>
      )}
      {error && <div className="errorText">{error}</div>}
      {data && (
        <>
          <NewsItem newsItem={data[0]} />
          <ul>
            {data.map((item) => (
              <NavLink key={item.id} to={"/news/" + item.id}>
                <NewsListItem newsItem={item} />
              </NavLink>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default NewsList;
