import { Link } from "react-router-dom";

export default function Navbar(){
  return (
    <nav className="bg-red-600 p-4 text-white flex justify-between">
      <Link to="/" className="font-bold text-xl">RUFILL • C-Drama</Link>
    </nav>
  )
}
