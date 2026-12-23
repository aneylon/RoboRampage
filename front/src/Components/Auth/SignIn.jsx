import { useContext, useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import useFetch from "../../Hooks/useFetch";
import Spinner from "../Loading/Spinner";
import { AuthContext } from "../../Context/authContext";

const SignIn = () => {
  const [email, setEmail] = useState(null);
  const [emailError, setEmailError] = useState(false);
  const [password, setPassword] = useState(null);
  const [passwordError, setPasswordError] = useState(false);

  const { loading, error, request } = useFetch();
  const { SignInUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const signIn = async () => {
    let result = await request("http://localhost:4200/auth/signin", "POST", {
      email,
      password,
    });
    if (result?.message.includes("success")) {
      let { email, id, token } = result;
      SignInUser({ email, id, token });
      navigate("/");
    }
  };

  useEffect(() => {
    // TODO : show correct error if error
    console.error("ERROR : ", error);
    setPasswordError("invalid password");
    setEmailError("not a valid email address");
  }, [error]);

  return (
    <>
      <div>
        {loading && (
          <div>
            <Spinner />
          </div>
        )}
        <div>
          <span>Email : </span>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="user@host.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </div>
        {emailError && (
          <div>
            <span className="errorText">{emailError}</span>
          </div>
        )}
        <div>
          <span>Password : </span>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Strong!23"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
        </div>
        {passwordError && (
          <div>
            <span className="errorText">{passwordError}</span>
          </div>
        )}
        <button disabled={!email && !password} onClick={signIn}>
          Sign In
        </button>
      </div>
      <div>
        No account? <NavLink to="/signup">Sign Up</NavLink>
      </div>
    </>
  );
};

export default SignIn;
