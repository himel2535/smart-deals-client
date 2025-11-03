import React from "react";
import { Link } from "react-router";

const Login = () => {
  return (
    <div className="card bg-base-100 mx-auto w-full max-w-sm shrink-0 shadow-2xl">
      <h1 className="text-5xl font-bold text-center">Login now!</h1>
      <div className="card-body">
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" />
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn  btn-primary mt-4">Login</button>
          <p>
            Already have an account ?{" "}
            <Link to="/register" className="text-blue-500">
              register
            </Link>
          </p>
        </fieldset>
      </div>
    </div>
  );
};

export default Login;
