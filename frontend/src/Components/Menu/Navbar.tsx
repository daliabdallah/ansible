import { useState, useEffect, Fragment } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import classnames from "classnames";

import { useModals } from "../../Context/ModalContext";
import { useAuth } from "../../Hooks/AuthProvider";
import { useUser } from "../../Context/UserContext";
import { useNotifications } from "../../Context/chat/NotificationContext";

import NotificationAndChat from "./NotificationAndChat";

import { FaChevronDown, FaChevronUp, FaSearch } from "react-icons/fa";

import Avatar from "../../img/Avatar.png";
import logo5 from "../../img/logo5.png";

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, logout, userRole } = useAuth();
  const { openModal } = useModals();
  const {
    notifications,
    fetchUserNotifications,
    handleNotificationClick,
  } = useNotifications();
  const [searchQuery, setSearchQuery] = useState("");
  const [profilePicUrl, setProfilePicUrl] = useState<string | null>(null);
  const [searchCategory, setSearchCategory] = useState(""); // "real-estate" or "vehicle"

  useEffect(() => {
    const storedProfilePic = sessionStorage.getItem("profilePicUrl");
    if (storedProfilePic) {
      setProfilePicUrl(`${storedProfilePic}?t=${new Date().getTime()}`);
    }
  }, []);

  const handleItemClick = (path: string) => {
    navigate(path);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCategory) {
      alert("Please select a category to search.");
      return;
    }

    if (searchQuery.trim()) {
      navigate(`/${searchCategory}/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      const fetchUserNotificationsNavbar = async () => {
        try {
          await fetchUserNotifications();
        } catch (error) {
          console.error("Error fetching notifications:", error);
        }
      };

      fetchUserNotificationsNavbar();
    }
  }, [isAuthenticated]);

  return (
    <div className="w-full bg-white shadow-sm">
      <div className="mx-auto w-full px-4 h-20 flex justify-between items-center max-w-screen-2xl">
        <div className="flex flex-1 items-center gap-2 py-1">
          <Link to="/">
            <img 
              src={logo5} 
              alt="logo" 
              className="w-22 h-14 cursor-pointer hover:opacity-80 transition-opacity" 
              onClick={() => handleItemClick("/")}
            />
          </Link>

          {/* Search Input with Category Dropdown */}
          <form onSubmit={handleSearch} className="relative ml-4 hidden md:flex flex-1 max-w-xl items-center">
            <input
              type="text"
              placeholder="Recherche ..."
              className="pl-4 pr-32 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <select
              className="absolute right-10 top-1/2 transform -translate-y-1/2 text-sm bg-white border-none focus:outline-none text-gray-600"
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
            >
              <option value="">Type</option>
              <option value="realEstate">Immobilier</option>
              <option value="vehicle">Vehicule</option>
            </select>

            <button
              type="submit"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-yellow-500"
            >
              <FaSearch />
            </button>
          </form>
        </div>

        {/* Menu Items */}
        <ul className="hidden md:flex items-center justify-between text-base">
          <li className="px-4 py-2">
            <Menu>
              <Menu.Item>
                {({ active }) => (
                  <Link
                    to="/"
                    className={`block px-4 py-2 text-sm ${active ? "text-yellow-500" : "text-black"}`}
                    onClick={() => handleItemClick("/")}
                  >
                    Acceuil
                  </Link>
                )}
              </Menu.Item>
            </Menu>
          </li>

          {/* Real Estate Dropdown */}
          <li className="p-4">
            <Menu as="div" className="relative inline-block text-left">
              {({ open }) => (
                <>
                  <Menu.Button className="hover:text-yellow-500 text-black text-sm focus:text-yellow-500 flex px-4 py-2">
                    Immobiliers
                    <span className="ml-2 pt-1">{open ? <FaChevronUp /> : <FaChevronDown />}</span>
                  </Menu.Button>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="origin-top-left absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white divide-y divide-gray-100 focus:outline-none">
                      <Menu.Item>
                        {({ active }) => (
                          <Link
                            to="/real-estate/type"
                            className={classnames(
                              active ? "text-yellow-500" : "text-black text-sm",
                              "block px-4 py-2 text-sm"
                            )}
                            onClick={() => handleItemClick("/real-estate/type")}
                          >
                            Publications
                          </Link>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <Link
                            to="/real-estate/list"
                            className={classnames(
                              active ? "text-yellow-500" : "text-black text-sm",
                              "block px-4 py-2 text-sm"
                            )}
                            onClick={() => handleItemClick("/real-estate/list")}
                          >
                            Mes Publications
                          </Link>
                        )}
                      </Menu.Item>
                    </Menu.Items>
                  </Transition>
                </>
              )}
            </Menu>
          </li>

          {/* Vehicle Dropdown */}
          <li className="p-4">
            <Menu as="div" className="relative inline-block text-left">
              {({ open }) => (
                <>
                  <Menu.Button className="hover:text-yellow-500 text-sm text-black focus:text-yellow-500 flex px-4 py-2">
                    Vehicules
                    <span className="ml-2 pt-1">{open ? <FaChevronUp /> : <FaChevronDown />}</span>
                  </Menu.Button>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="origin-top-left absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white divide-y divide-gray-100 focus:outline-none">
                      <Menu.Item>
                        {({ active }) => (
                          <Link
                            to="/vehicles/type"
                            className={classnames(
                              active ? "text-yellow-500" : "text-black text-sm",
                              "block px-4 py-2 text-sm"
                            )}
                            onClick={() => handleItemClick("/vehicles/type")}
                          >
                            Voir Publications
                          </Link>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <Link
                            to="/vehicle/list"
                            className={classnames(
                              active ? "text-yellow-500" : "text-black text-sm",
                              "block px-4 py-2 text-sm"
                            )}
                            onClick={() => handleItemClick("/vehicle/list")}
                          >
                            Mes Publications
                          </Link>
                        )}
                      </Menu.Item>
                    </Menu.Items>
                  </Transition>
                </>
              )}
            </Menu>
          </li>

          <li className="p-4">
            <Link
              to="/addProperty"
              className="hover:text-yellow-500 text-black text-sm focus:text-yellow-500 flex px-4 py-2"
            >
              Ajouter
            </Link>
          </li>

          {/* Authenticated User Section */}
          {!isAuthenticated ? (
            <li className="p-4">
            <button
              className="px-4 py-2 text-white rounded hover:bg-yellow-400"
              style={{ backgroundColor: '#219EBC' }}
              onClick={() => openModal("signIn")}
            >
              Se Connecter
            </button>
          </li>
          ) : (
            userRole === "USER" && (
              <>
                <li className="py-2">
                  <NotificationAndChat />
                </li>
                <li className="py-2">
                  <Menu as="div" className="relative inline-block text-left">
                    <Menu.Button className="hover:text-yellow-500 text-black focus:text-yellow-500 flex px-2 py-2">
                      <div className="btn btn-ghost btn-circle avatar">
                        <div className="w-10 rounded-full">
                          <img
                            src={profilePicUrl || Avatar}
                            alt="Profile"
                            className="h-10 w-10 rounded-full"
                          />
                        </div>
                      </div>
                    </Menu.Button>
                    <Transition
                      as={Fragment}
                      enter="transition ease-out duration-100"
                      enterFrom="transform opacity-0 scale-95"
                      enterTo="transform opacity-100 scale-100"
                      leave="transition ease-in duration-75"
                      leaveFrom="transform opacity-100 scale-100"
                      leaveTo="transform opacity-0 scale-95"
                    >
                      <Menu.Items className="origin-top-right absolute right-0 mt-2 w-52 rounded-md shadow-lg bg-white divide-y divide-gray-100 focus:outline-none">
                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              to="/user/default"
                              className={classnames(
                                active ? "text-yellow-500" : "text-black",
                                "block px-4 py-2 text-sm"
                              )}
                            >
                              Profile
                            </Link>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              className={classnames(
                                active ? "text-yellow-500" : "text-black",
                                "block px-4 py-2 text-sm w-full text-left"
                              )}
                              onClick={logout}
                            >
                              Logout
                            </button>
                          )}
                        </Menu.Item>
                      </Menu.Items>
                    </Transition>
                  </Menu>
                </li>
              </>
            )
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;