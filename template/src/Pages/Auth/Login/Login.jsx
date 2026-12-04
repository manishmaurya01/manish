import AuthLeft from "../../../Components/Auth/AuthLeft";
import AuthRight from "../../../Components/Auth/AuthRight";
import "../../../Css/Auth/Login.css";

export default function Login() {
  return (
    <div className="login-Wrapper">
      <div className="login-page">
        <div className="login-left">
          <AuthLeft />
        </div>

        <div className="login-right">
          <AuthRight />
        </div>
      </div>
    </div>
  );
}
