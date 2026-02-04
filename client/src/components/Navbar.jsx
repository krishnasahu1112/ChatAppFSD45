import React from "react";

const Navbar = ({
  isLoggedIn,
  setIsLoggedIn,
  setIsLoginView,
  theme,
  handleThemeChange,
}) => {
  const themes = [
    "light", "dark", "claude", "spotify", "vscode", "black", "corporate",
    "ghibli", "gourmet", "luxury", "mintlify", "pastel", "perplexity",
    "shadcn", "slack", "soft", "valorant",
  ];

  return (
    <nav className="navbar bg-base-100 shadow-sm px-4 border-b border-base-200">
      {/* Start: Logo */}
      <div className="navbar-start">
        <div className="flex items-center gap-2">
          <div className="bg-primary text-primary-content p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
          <span className="text-xl font-black uppercase tracking-tight">ChatFlow</span>
        </div>
      </div>

      {/* End: Actions */}
      <div className="navbar-end flex items-center gap-2">
        {!isLoggedIn ? (
          <div className="flex gap-2">
            <button onClick={() => setIsLoginView(true)} className="btn btn-ghost btn-sm">Login</button>
            <button onClick={() => setIsLoginView(false)} className="btn btn-secondary btn-sm">Register</button>
          </div>
        ) : (
          <div className="dropdown dropdown-end flex gap-4">
            <label tabIndex={0} className="avatar cursor-pointer">
              <div className="w-9 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Krishna" alt="user" className="" />
              </div>
            </label>
            <ul tabIndex={0} className="dropdown-content menu p-2 shadow-lg bg-base-100 rounded-box w-fit mt-4 border border-base-200 z-[1]">
              <li><button onClick={() => setIsLoggedIn(false)} className="text-error font-bold">Logout</button></li>
            </ul>
          </div>
        )}

        {/* Standard Select: Closes automatically and stays in place */}
        <select
          className="select select-bordered select-sm w-fit min-w-[120px] max-w-[150px]"
          value={theme}
          onChange={handleThemeChange}
        >
          <option disabled value="">Pick a theme</option>
          {themes.map((t) => (
            <option key={t} value={t} className="capitalize">
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </option>
          ))}
        </select>
      </div>
    </nav>
  );
};

export default Navbar;
