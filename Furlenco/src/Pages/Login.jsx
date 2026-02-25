import ".css/Login.css";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

const Login = () => {

  const onSubmit = (data) => {
    console.log("Login Data:", data);
    reset();
  };

  return (
    <div className="LoginPage">
      <div className="LoginForm">
        <h2>Welcome Back</h2>
        <p>Sign in to your account</p>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Email */}
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              {...register("customerEmail", {
                required: "Email is required",
              })}
              placeholder="Enter your email"
            />
            {errors.customerEmail && (
              <p className="error">{errors.customerEmail.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              {...register("customerPassword", {
                required: "Password is required",
              })}
              placeholder="Enter your password"
            />
            {errors.customerPassword && (
              <p className="error">{errors.customerPassword.message}</p>
            )}
          </div>

          <button type="submit">Login</button>

          <div className="form-footer">
            <p>
              Don’t have an account? <Link to="/register">Sign Up</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;