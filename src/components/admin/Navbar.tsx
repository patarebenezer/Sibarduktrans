"use client";
import { getUsername, logout } from "@/utils/session";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoIosNotificationsOutline } from "react-icons/io";
import { IoLogOutOutline } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";

function Navbar({ toggleSidebar }: { toggleSidebar: () => void }) {
  const [username, setUsername] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUsername = async () => {
      try {
        const username = await getUsername();
        setUsername(username);
      } catch (error) {
        console.error(error);
      }
    };

    fetchUsername();
  }, []);

  const logoutAction = async () => {
    try {
      await logout();
      router.replace("/login");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <div className="navbar bg-base-100 border-b-2">
        <div className="flex-none navbar-start">
          <button className="btn btn-square btn-ghost" onClick={toggleSidebar}>
            <RxHamburgerMenu className="w-6 h-6 text-blue-950" />
          </button>
        </div>
        <div className="flex-none navbar-end">
          <div className="dropdown dropdown-end me-2">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <div className="indicator">
                <IoIosNotificationsOutline className="w-6 h-6" />
                <span className="badge badge-sm indicator-item">8</span>
              </div>
            </div>
            <div
              tabIndex={0}
              className="card card-compact dropdown-content bg-base-100 z-[1] mt-3 w-52 shadow"
            >
              <div className="card-body">
                <span className="text-lg font-bold">Hello</span>
                <div className="card-actions">
                  <button className="btn btn-primary btn-block">Clear</button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center me-8">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar flex"
            >
              <div className="w-9 rounded-full">
                <Image
                  alt="Avatar"
                  width={100}
                  height={100}
                  src="/logo/logo-sibarduktrans.png"
                />
              </div>
            </div>
            <p className="font-semibold ms-2">{username}</p>
          </div>
          <div className="btn btn-square btn-ghost" onClick={logoutAction}>
            <IoLogOutOutline className="w-6 h-6" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
