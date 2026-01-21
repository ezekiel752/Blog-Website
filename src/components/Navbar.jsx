import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
      <nav className="navbar p-4 sm:p-5 flex items-center justify-between max-w-7xl mx-auto my-0 border-b border-b-solid border-b-[#444444]">
        <h1 className="text-[#5165d4] text-xl sm:text-2xl md:text-3xl font-bold truncate pr-4">
          The Ezekiel Blog
        </h1>
        <div className="flex justify-between gap-3 sm:gap-5 text-sm sm:text-base">
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "text-[#5165d4] font-semibold border-b-2 border-[#5165d4] pb-1"
                : "hover:text-[#5165d4] transition-colors"
            }
            to="/"
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "text-[#5165d4] font-semibold border-b-2 border-[#5165d4] pb-1"
                : "hover:text-[#5165d4] transition-colors"
            }
            to="/create"
          >
            New Blog
          </NavLink>
        </div>
      </nav>
    );
}
 
export default Navbar;