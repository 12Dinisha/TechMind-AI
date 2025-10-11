import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="bg-red-600 p-4 text-white flex justify-between">
    <Link to="/" className="font-bold text-xl">C-Drama Hub</Link>
    <div>
      <Link to="/favorites" className="mr-4 hover:underline">Favorites</Link>
    </div>
  </nav>
);

export default Navbar;
