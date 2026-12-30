import AuthLayout from "../../components/auth/AuthLayout";
import LoginForm from "../../components/auth/LoginForm";
import Navbar from "../../layouts/Navbar";

function Login() {
  return (
    // <AuthLayout>
    <>
    <Navbar/>
      <LoginForm />
      </>
    /* </AuthLayout> */
  );
}

export default Login;