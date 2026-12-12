import { useEffect, useState } from "react";
import Spinner from "../Loading/Spinner";
import useFetch from "../../Hooks/useFetch";

const AddNews = () => {
  const [newsTitle, setNewsTitle] = useState(null);
  const [newsContent, setNewsContent] = useState(null);
  const [inputValid, setInputValid] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const { data, loading, error, request } = useFetch();

  const addNews = () => {
    setShowSuccess(false);
    request("http://localhost:4200/news", "POST", {
      title: newsTitle,
      content: newsContent,
    });
  };

  useEffect(() => {
    if (data?.message.toLowerCase().includes("success")) {
      setNewsTitle("");
      setNewsContent("");
      setShowSuccess(true);
    }
  }, [data]);

  useEffect(() => {
    if (
      newsTitle !== null &&
      newsTitle !== "" &&
      newsContent !== "" &&
      newsContent !== null
    ) {
      setInputValid(true);
    } else {
      setInputValid(false);
    }
  }, [newsContent, newsTitle]);

  return (
    <div>
      <h1>Add News</h1>
      <div>
        {showSuccess && (
          <div>
            <h2>News Item added.</h2>
          </div>
        )}
        {error && (
          <div>
            <span className="errorText">{error}</span>
          </div>
        )}
        {loading && (
          <div>
            <Spinner />
          </div>
        )}
        <span>Title : </span>
        <input
          type="text"
          name="title"
          id="title"
          placeholder="Title"
          value={newsTitle}
          onChange={(e) => setNewsTitle(e.target.value)}
        />
        <div>
          {!newsTitle && <span className="errorText">Title is required.</span>}
        </div>
        <span>content : </span>
        <textarea
          type="text"
          name="content"
          id="content"
          placeholder="Content"
          value={newsContent}
          onChange={(e) => setNewsContent(e.target.value)}
        />
        <div>
          {!newsContent && (
            <span className="errorText">Content is required.</span>
          )}
        </div>
        <button onClick={addNews} disabled={!inputValid}>
          Add News
        </button>
      </div>
    </div>
  );
};

export default AddNews;
