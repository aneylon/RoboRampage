import { useEffect, useState } from "react";
import Spinner from "../Loading/Spinner";
import useFetch from "../../Hooks/useFetch";

const BugReport = () => {
  // TODO : Get logged in user info?
  const [email, setEmail] = useState(null);
  const [bugOrFeedback, setBugOrFeedback] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const { data, loading, error, request } = useFetch();

  const enabled = () => {
    return (
      email !== null &&
      email !== "" &&
      bugOrFeedback !== null &&
      bugOrFeedback !== "" &&
      !loading
    );
  };
  const submit = () => {
    setShowSuccess(false);
    request("http://localhost:4200/feedback", "POST", {
      email,
      bugOrFeedback,
    });
  };

  useEffect(() => {
    if (data?.message.toLowerCase().includes("success")) {
      setBugOrFeedback("");
      setShowSuccess(true);
    }
  }, [data]);

  return (
    <div>
      <h1>Bug Report / Feedback</h1>
      {showSuccess && (
        <div>
          <h2>Bug or Feedback sent.</h2>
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
      <div>
        <input
          type="email"
          name="email"
          id="email"
          value={email}
          disabled={loading}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <textarea
          name="bugOrFeedback"
          id="bugOrFeedback"
          disabled={loading}
          value={bugOrFeedback}
          onChange={(e) => setBugOrFeedback(e.target.value)}
        ></textarea>
      </div>
      <div>
        <button onClick={submit} disabled={!enabled()}>
          submit
        </button>
      </div>
    </div>
  );
};

export default BugReport;
