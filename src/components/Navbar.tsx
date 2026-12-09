import { useState } from "react";
import { message } from "antd";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { BiBulb } from "react-icons/bi";
import { IoMdLogOut } from "react-icons/io";
import { HiChartBar, HiCalculator, HiHome } from "react-icons/hi";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import LogoEmsa from "../data/LogosEMSAs2.png";
import { useContextState } from "../contexts/ContextProvider";

const NAV_ITEMS = [
  { to: "/", label: "Resumen", icon: <HiHome className="text-base" />, end: true },
  {
    to: "/tension",
    label: "Ausencia de tensión",
    icon: <HiChartBar className="text-base" />,
  },
  {
    to: "/medidores",
    label: "Estado de medidores",
    icon: <HiCalculator className="text-base" />,
  },
];

const Navbar = () => {
  const { setLogin, setUser, user } = useContextState();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setMobileOpen(false);
    setLogin(false);
    setUser({ name: "" });
    message.success("Sesión cerrada");
    navigate("/");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="flex items-center justify-between h-16 gap-4">
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 hover:text-slate-900 shrink-0"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#081c3a] text-emerald-400">
              <BiBulb className="text-lg" />
            </span>
            <span>
              SMART<span className="text-[#15803d]">ECO</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Principal">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-slate-900 text-white hover:text-white"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <img
            src={LogoEmsa}
            alt="EMSA"
            className="hidden sm:block h-6 w-auto object-contain opacity-90"
          />

          <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {user?.name || "admin"}
          </span>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-700 hover:text-red-700 hover:bg-red-50 border border-slate-200 transition-colors"
          >
            <IoMdLogOut className="text-base" />
            <span className="hidden sm:inline">Cerrar sesión</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 md:hidden"
          >
            {mobileOpen ? (
              <AiOutlineClose className="text-lg" />
            ) : (
              <AiOutlineMenu className="text-lg" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="md:hidden pb-3 pt-1 border-t border-slate-100 space-y-1"
          aria-label="Navegación móvil"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-slate-900 text-white hover:text-white"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
};

export default Navbar;
