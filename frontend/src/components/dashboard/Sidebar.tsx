import {
  CalendarDays,
  Heart,
  Home,
  LogOut,
  Ticket,
  PlusSquare,
  LayoutDashboard,
} from "lucide-react";

import { useAuthStore } from "@/store/authStore";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  
  const navigate = useNavigate();

  const logout = useAuthStore(
    (state) => state.logout
  );

  const user = useAuthStore(
  (state) => state.user
);
const menuItems = [
  {
    icon: Home,
    label: "Home",
    path: "/dashboard",
  },

  ...(user?.role === "ORGANIZER"
    ? [
        {
          icon: PlusSquare,
          label: "Create Event",
          path: "/create-event",
        },
      ]
    : []),
    {
  icon: LayoutDashboard,
  label: "My Events",
  path: "/my-events",
},

{
  icon: Ticket,
  label: "Bookings",
  path: "/bookings",
},

  {
    icon: CalendarDays,
    label: "Events",
    path: "/dashboard",
  },
];

  return (
    <aside className="flex h-screen w-[240px] flex-col border-r border-zinc-900 bg-black px-5 py-7">
      
      {/* LOGO */}
      <div className="mb-12 flex justify-center">
        <div className="rounded-full border border-white/10 px-6 py-2">
          <h1
            className="text-2xl tracking-[0.28em] text-white"
            style={{
              fontFamily:
                "Cormorant Garamond, serif",
            }}
          >
            SEATFLOW
          </h1>
        </div>
      </div>

      {/* MENU */}
      <div className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
  key={item.label}
  onClick={() =>
    navigate(item.path)
  }
              className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-zinc-500 transition hover:bg-zinc-900 hover:text-white"
            >
              <Icon size={18} />

              <span className="text-sm font-medium">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* SPACER */}
      <div className="flex-1" />

      {/* LOGOUT */}
      <button
        onClick={logout}
        className="flex items-center gap-4 rounded-2xl px-4 py-3 text-red-400 transition hover:bg-red-500/10"
      >
        <LogOut size={18} />

        <span className="text-sm font-medium">
          Logout
        </span>
      </button>
    </aside>
  );
}

export default Sidebar;