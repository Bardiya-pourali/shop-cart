import Container from "../../componenets/container/Container";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";
import { useState } from "react";
import "./style.css";



const Login = () => {
  const { handleLogin } = useShoppingCartContext();

  const [user, setUser] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value,
    });
  };

  const submitForm=(e: React.ChangeEvent<HTMLFormElement>)=>{
    e.preventDefault()
  }

  return (
    <Container>
      <script />
      <section className="Container text-right">
        <div className="login-container">
          <div className="circle circle-one"></div>
          <div className="form-container">
            <h1>ورود</h1>
            <form onSubmit={submitForm}>
              <input
              className="text-right"
                type="text"
                name="username"
                placeholder="اسم کاربری"
                onChange={handleChange}
                value={user.username}
              />
              <input
              className="text-right"
                type="password"
                name="password"
                placeholder="رمز عبور"
                onChange={handleChange}
                value={user.password}
              />
              <button
                className="opacity"
                type="submit"
                onClick={() => handleLogin(user.username, user.password)}
              >
                ورود
              </button>
            </form>
          </div>
          <div className="circle circle-two"></div>
        </div>
        <div className="theme-btn-container"></div>
      </section>
    </Container>
  );
};
export default Login;
