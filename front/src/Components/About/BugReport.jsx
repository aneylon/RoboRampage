import { useContext, useEffect, useState } from "react";
import Spinner from "../Loading/Spinner";
import useFetch from "../../Hooks/useFetch";
import { AuthContext } from "../../Context/authContext";

const BugReport = () => {
  // TODO : Get logged in user info?
  const { user } = useContext(AuthContext);
  console.log({ user });
  const [email, setEmail] = useState(user ? user.email : null);
  const [bugOrFeedback, setBugOrFeedback] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [inputValid, setInputValid] = useState(false);

  const { data, loading, error, request } = useFetch();

  useEffect(() => {
    if (
      email !== null &&
      email !== "" &&
      bugOrFeedback !== "" &&
      bugOrFeedback !== null
    ) {
      setInputValid(true);
    } else {
      setInputValid(false);
    }
  }, [email, bugOrFeedback]);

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
          placeholder="Contact Email"
          value={email}
          disabled={loading}
          onChange={(e) => setEmail(e.target.value)}
        />
        {!inputValid && (
          <div>
            <span className="errorText">A contact email is required.</span>
          </div>
        )}
      </div>
      <div>
        <textarea
          name="bugOrFeedback"
          id="bugOrFeedback"
          placeholder="What issue did you experience?"
          disabled={loading}
          value={bugOrFeedback}
          onChange={(e) => setBugOrFeedback(e.target.value)}
        ></textarea>
        {!inputValid && (
          <div>
            <span className="errorText">
              Please provide a brief description of the problem.
            </span>
          </div>
        )}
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
