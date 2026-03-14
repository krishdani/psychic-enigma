"use client";
import { useAppDispatch, useAppSelector } from "@/app/redux";
import { setIsDarkMode, setIsSidebarCollapsed, logout } from "@/state";
import { Bell, Menu, Moon, Settings, Sun, LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

const Navbar = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const isSidebarCollapsed = useAppSelector((state) => state.global.isSidebarCollapsed);
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
  const authUser = useAppSelector((state) => state.global.authUser);

  const toggleSidebar = () => dispatch(setIsSidebarCollapsed(!isSidebarCollapsed));
  const toggleDarkMode = () => dispatch(setIsDarkMode(!isDarkMode));

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  return (
    <div className="flex justify-between items-center w-full mb-7">
      {/* left side */}
      <div className="flex justify-between items-center gap-5 ">
        <button
          className="px-3 py-3 bg-gray-100 rounded-lg hover:bg-gray-200"
          onClick={toggleSidebar}
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="relative">
          <input
            type="search"
            placeholder="Type to search groups & products"
            className="pl-10 pr-4 py-2 w-50 md:w-60 border border-gray-300 bg-white text-black placeholder:text-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
          />

          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Bell className="text-gray-500" size={20} />
          </div>
        </div>
      </div>

      {/* right side */}

      <div className="flex justify-between items-center gap-5">
        <div className="hidden md:flex justify-between items-center gap-5 ">
          <div>
            <button onClick={toggleDarkMode}>
              {isDarkMode ? (
                <Sun className="cursor-pointer text-gray-500" size={24} />
              ) : (
                <Moon className="cursor-pointer text-gray-500" size={24} />
              )}
            </button>
          </div>
          <div className="relative">
            <Bell className="cursor-pointer text-gray-500" size={24} />
            <span className="absolute -top-2 -right-2 inline-flex items-center justify-center px-[0.4rem] py-1 text-xs font-semibold leading-none text-red-100 bg-red-400 rounded-full">
              3
            </span>
          </div>
          <hr className="w-0 h-7 border border-solid border-l border-gray-300 mx-3" />
          <div className="flex items-center gap-3 cursor-pointer">
            <Image 
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(authUser?.name || authUser?.email || "User")}&background=2563eb&color=ffffff`}
              alt="profile"
              width={40}
              height={40}
              className="rounded-full h-10 w-10 object-cover"
              unoptimized
            />
            <span className="font-semibold">{authUser?.name || authUser?.email || "User"}</span>
          </div>
          <button onClick={handleLogout} title="Logout" className="p-1 rounded hover:bg-gray-100">
            <LogOut className="cursor-pointer text-gray-600 hover:text-black" size={22} />
          </button>
        </div>
        <Link href="/settings">
          <Settings className="cursor-pointer text-gray-500 " size={24} />
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
