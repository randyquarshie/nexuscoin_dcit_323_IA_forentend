import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-8">
        <Link to="/">
          <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="20" fill="#1652F0" />
            <path
              d="M20 8C13.373 8 8 13.373 8 20C8 26.627 13.373 32 20 32C25.822 32 30.704 27.969 31.747 22.5H25.4C24.478 25.107 22.444 27 20 27C16.686 27 14 23.866 14 20C14 16.134 16.686 13 20 13C22.444 13 24.478 14.893 25.4 17.5H31.747C30.704 12.031 25.822 8 20 8Z"
              fill="white"
            />
          </svg>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/explore"
            className="text-gray-700 hover:text-black font-medium text-sm"
          >
            Cryptocurrencies
          </Link>
          <span className="text-gray-700 font-medium text-sm cursor-pointer hover:text-black">
            Individuals
          </span>
          <span className="text-gray-700 font-medium text-sm cursor-pointer hover:text-black">
            Businesses
          </span>
          <span className="text-gray-700 font-medium text-sm cursor-pointer hover:text-black">
            Institutions
          </span>
          <span className="text-gray-700 font-medium text-sm cursor-pointer hover:text-black">
            Developers
          </span>
          <span className="text-gray-700 font-medium text-sm cursor-pointer hover:text-black">
            Company
          </span>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        <button className="text-gray-700 hover:text-black p-2">🔍</button>
        <button className="text-gray-700 hover:text-black p-2">🌐</button>
        <Link
          to="/signin"
          className="text-black-900 font-medium px-4 py-2 rounded-full border border-gray-300 hover:border-gray-500 text-sm"
        >
          Sign in
        </Link>
        <Link
          to="/signup"
          className="text-white px-4 py-2 rounded-full font-medium text-sm"
          style={{ backgroundColor: "#1652F0" }}
        >
          Sign up
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
