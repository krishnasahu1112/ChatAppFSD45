import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import { axiosInstance } from './lib/axios';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginView, setIsLoginView] = useState(true);
  const [formData, setFormData] = useState({ fullName: "", email: "", password: "" });
  const [theme, setTheme] = useState(localStorage.getItem("chat-theme") || "light");

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isLoginView ? "/auth/login" : "/auth/signup";
      const res = await axiosInstance.post(endpoint, formData);
      
      if (res.status === 200 || res.status === 201) {
        setIsLoggedIn(true);
        alert(`Welcome, ${res.data.fullName}!`);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Authentication failed");
    }
  };

  const handleThemeChange = (e) => {
    setTheme(e.target.value);
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("chat-theme", theme);
  }, [theme]);

  return (
    <div className="min-h-screen bg-base-200 flex flex-col">
      {/* ADDED PROPS HERE: theme and handleThemeChange */}
      <Navbar 
        isLoggedIn={isLoggedIn} 
        setIsLoggedIn={setIsLoggedIn} 
        setIsLoginView={setIsLoginView} 
        theme={theme}
        handleThemeChange={handleThemeChange}
      />
      
      <main className="flex-1 flex items-center justify-center p-4">
        {!isLoggedIn ? (
          <div className="card w-full max-w-sm bg-base-100 shadow-2xl">
            <div className="card-body">
              <h2 className="card-title text-2xl justify-center mb-4 border-b pb-2">
                {isLoginView ? 'Login' : 'Create Account'}
              </h2>
              <form onSubmit={handleAuth} className="space-y-4">
                {!isLoginView && (
                  <input 
                    type="text" placeholder="Full Name" className="input input-bordered w-full" 
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})} required 
                  />
                )}
                <input 
                  type="email" placeholder="Email" className="input input-bordered w-full" 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} required 
                />
                <input 
                  type="password" placeholder="Password" className="input input-bordered w-full" 
                  onChange={(e) => setFormData({...formData, password: e.target.value})} required 
                />
                <button type="submit" className="btn btn-primary w-full mt-4 font-bold">
                  {isLoginView ? 'Sign In' : 'Sign Up'}
                </button>
              </form>
              <button onClick={() => setIsLoginView(!isLoginView)} className="link link-hover text-sm mt-2 text-center">
                {isLoginView ? "New here? Create account" : "Already a member? Login"}
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <h1 className="text-4xl font-bold text-primary">Success!</h1>
            <p className="mt-2 text-lg">You are now logged in to ChatFlow.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
