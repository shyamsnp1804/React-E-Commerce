import { NavLink } from "react-router";
import { CircleUserRound } from "lucide-react";
import { useContext } from "react";
import { MyProduct } from "../context/ProductCreate";

const Navbar = () => {
  let { cart } = useContext(MyProduct);

  return (
    <div className="h-12 px-10 bg-gray-500 flex items-center justify-between">
      <p>E-COMMERCE</p>

      <div className="flex gap-2 font-semibold">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-red-800" : "text-black"
          }
          end
        >
          Home
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive ? "text-red-600" : "text-black"
          }
          end
        >
          Cart 🛒{cart.length}
        </NavLink>
      </div>

      <div>
        <CircleUserRound />
      </div>
    </div>
  );
};

export default Navbar;
