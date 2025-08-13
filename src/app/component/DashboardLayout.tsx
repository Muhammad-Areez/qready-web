"use client";
import Image from "next/image";
import images from "../../../public/assets/images";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faXmark,
  faBars,
  faAngleDown,
} from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { onMessage } from "firebase/messaging";
import { messaging } from "../../../public/firebase";
import { requestFirebaseNotificationPermission } from "../../../public/notificationService";
import { toast } from "react-toastify";

const DashboardLayout: React.FC<{
  children: any;
}> = ({ children }) => {
  const router = useRouter();
  const [openIndex, setOpenIndex] = useState(null);
  const { selectedRole } = useSelector((state: any) => state.role);
  const { token, isLogin, user } = useSelector((state: any) => state.user);
  const pathname = usePathname();
  useEffect(() => {
    requestFirebaseNotificationPermission();
  }, []);
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Safe to use window
    }
  }, []);
  
  if (messaging) {
    onMessage(messaging, (payload) => {
      console.log("Foreground message received:", payload);

      // Optional: show custom in-app notification UI
      const { title, body } = payload.notification!;
      toast(body);
    });
  }

  useEffect(() => {
    console.log(token, isLogin, selectedRole);
    if (!token && !isLogin) {
      router.replace("/auth/login");
    } else {
      const pathnameSplit = pathname.split("/").filter(Boolean).pop();
      const firstSegment = pathname.split("/").filter(Boolean)[0];
      console.log(firstSegment);
      if (selectedRole === 0) {
        if (firstSegment !== "property-management") {
          router.replace("/property-management/dashboard");
        }
      } else if (selectedRole === 1) {
        if (firstSegment !== "front-desk") {
          router.replace("/front-desk/dashboard");
        }
      } else if (selectedRole === 2) {
        if (firstSegment !== "house-keeping") {
          router.replace("/house-keeping/dashboard");
        }
      } else if (selectedRole === 3) {
        if (firstSegment !== "engineering") {
          router.replace("/engineering/dashboard");
        }
      }
    }
  }, [token, isLogin]);

  console.log(selectedRole);

  const links = [
    {
      title: "Dashboard",
      href: "/property-management/dashboard",
      icon: images.navIcon4,
      sublinks: [],
    },
    {
      title: "Housekeeping",
      href: "/property-management/houseKeeping-staff",
      icon: images.navIcon1,
      sublinks: [
        {
          title: "HouseKeeping Staff",
          href: "/property-management/houseKeeping-staff",
        },
        { title: "Rooms", href: "/property-management/rooms" },
      ],
    },
    {
      title: "Engineering",
      href: "/dashboard/engineering",
      icon: images.navIcon2,
      sublinks: [
        {
          title: "Engineers",
          href: "/property-management/engineering-employees",
        },
        {
          title: "Plant Control Panel",
          href: "/property-management/plant-control",
        },
      ],
    },
    {
      title: "Front Desk",
      href: "/property-management/front-desk",
      icon: images.navIcon3,
      sublinks: [],
    },
    {
      title: "My Tasks",
      href: "/dashboard/engineering",
      icon: images.navIcon9,
      sublinks: [
        {
          title: "Housekeeping",
          href: "/property-management/housekeeping-my-tasks",
        },
        {
          title: "Engineering",
          href: "/property-management/engineering-my-tasks",
        },
      ],
    },
    {
      title: "Tasks",
      href: "/dashboard/engineering",
      icon: images.navIcon7,
      sublinks: [
        {
          title: "Housekeeping",
          href: "/property-management/housekeeping-tasks",
        },
        {
          title: "Engineering",
          href: "/property-management/engineering-tasks",
        },
      ],
    },
    {
      title: "Defered Tasks",
      href: "/property-management/defer-task",
      icon: images.navIcon5,
      sublinks: [],
    },
    {
      title: "To-Do-List",
      href: "/dashboard/engineering",
      icon: images.navIcon13,
      sublinks: [
        {
          title: "Housekeeping",
          href: "/property-management/housekeeping-list",
        },
        { title: "Engineering", href: "/property-management/engineering-list" },
      ],
    },
    {
      title: "Reports",
      href: "/property-management/report",
      icon: images.navIcon8,
      sublinks: [],
    },
    {
      title: "Chat",
      href: "/property-management/chat",
      icon: images.navIcon11,
      sublinks: [],
    },
    {
      title: "Settings",
      href: "/property-management/settings",
      icon: images.navIcon12,
      sublinks: [],
    },
  ];
  const frontDeskLinks = [
    {
      title: "Dashboard",
      href: "/front-desk/dashboard",
      icon: images.navIcon4,
      sublinks: [],
    },
    {
      title: "Employees",
      href: "/front-desk/front-desk",
      icon: images.navIcon14,
      sublinks: [],
    },
    {
      title: "Rooms",
      href: "/front-desk/rooms",
      icon: images.navIcon15,
      sublinks: [],
    },
    {
      title: "My Tasks",
      href: "/dashboard/engineering",
      icon: images.navIcon9,
      sublinks: [
        {
          title: "Housekeeping",
          href: "/front-desk/housekeeping-my-tasks",
        },
        {
          title: "Engineering",
          href: "/front-desk/engineering-my-tasks",
        },
      ],
    },
    {
      title: "Tasks",
      href: "/dashboard/engineering",
      icon: images.navIcon7,
      sublinks: [
        {
          title: "Housekeeping",
          href: "/front-desk/housekeeping-tasks",
        },
        {
          title: "Engineering",
          href: "/front-desk/engineering-tasks",
        },
      ],
    },

    {
      title: "To-Do-List",
      href: "/dashboard/engineering",
      icon: images.navIcon13,
      sublinks: [
        {
          title: "Housekeeping",
          href: "/front-desk/housekeeping-list",
        },
        { title: "Engineering", href: "/front-desk/engineering-list" },
      ],
    },
    {
      title: "Reports",
      href: "/front-desk/report",
      icon: images.navIcon8,
      sublinks: [],
    },
    {
      title: "Chat",
      href: "/front-desk/chat",
      icon: images.navIcon11,
      sublinks: [],
    },
    {
      title: "Settings",
      href: "/front-desk/settings",
      icon: images.navIcon12,
      sublinks: [],
    },
  ];
  const housekeeping = [
    {
      title: "Dashboard",
      href: "/house-keeping/dashboard",
      icon: images.navIcon4,
      sublinks: [],
    },
    {
      title: "Employees",
      href: "/house-keeping/housekeeping-employee",
      icon: images.navIcon14,
      sublinks: [],
    },
    {
      title: "Rooms  List",
      href: "/house-keeping/rooms",
      icon: images.navIcon15,
      sublinks: [],
    },
    {
      title: "My Tasks",
      href: "/house-keeping/my-tasks",
      icon: images.navIcon9,
      sublinks: [],
    },
    {
      title: "Tasks",
      href: "/house-keeping/tasks",
      icon: images.navIcon7,
      sublinks: [],
    },

    {
      title: "To-Do-List",
      href: "/house-keeping/to-do-list",
      icon: images.navIcon13,
      sublinks: [],
    },
    {
      title: "Reports",
      href: "/house-keeping/report",
      icon: images.navIcon8,
      sublinks: [],
    },
    {
      title: "Chat",
      href: "/house-keeping/chat",
      icon: images.navIcon11,
      sublinks: [],
    },
    {
      title: "Settings",
      href: "/house-keeping/settings",
      icon: images.navIcon12,
      sublinks: [],
    },
  ];
  const engineering = [
    {
      title: "Dashboard",
      href: "/engineering/dashboard",
      icon: images.navIcon4,
      sublinks: [],
    },
    {
      title: "Employees",
      href: "/engineering/engineering-employee",
      icon: images.navIcon14,
      sublinks: [],
    },
    {
      title: "Plant Control Panel",
      href: "/engineering/plant-control",
      icon: images.navIcon16,
      sublinks: [],
    },
    {
      title: "My Tasks",
      href: "/engineering/my-tasks",
      icon: images.navIcon9,
      sublinks: [],
    },
    {
      title: "Tasks",
      href: "/engineering/tasks",
      icon: images.navIcon7,
      sublinks: [],
    },
    {
      title: "Defered Tasks",
      href: "/engineering/defer-task",
      icon: images.navIcon5,
      sublinks: [],
    },
    {
      title: "To-Do-List",
      href: "/engineering/to-do-list",
      icon: images.navIcon13,
      sublinks: [],
    },
    {
      title: "Reports",
      href: "/engineering/report",
      icon: images.navIcon8,
      sublinks: [],
    },
    {
      title: "Chat",
      href: "/engineering/chat",
      icon: images.navIcon11,
      sublinks: [],
    },
    {
      title: "Settings",
      href: "/engineering/settings",
      icon: images.navIcon12,
      sublinks: [],
    },
  ];
  const toggleDropdown = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    const currentPageUrl = window.location.pathname;

    document.querySelectorAll(".nav__links a").forEach((link) => {
      link.classList.remove("active");
      if (currentPageUrl === link.getAttribute("href")) {
        link.classList.add("active");
      }
    });
    links.forEach((item, index) => {
      if (item.sublinks.some((sub) => sub.href === currentPageUrl)) {
        setOpenIndex(index);
      }
    });
  }, [router.pathname]);

  const toggleSidebar = () => {
    document.querySelector(".aside").classList.toggle("active");
  };

  const closeSidebar = () => {
    document.querySelector(".aside").classList.remove("active");
  };
  

  return (
    <>
      <div className="flex h-screen bg-gray-100">
        {/* Sidebar */}
        <aside className="aside">
          <div className="asideLogo">
            <Image src={images.mainLogo} alt="Logo" />
          </div>
          <nav>
            <ul className="nav__links">
              {selectedRole === 0 &&
                links.map((item, index) => (
                  <li key={index} className="nav-item">
                    {item.sublinks.length > 0 ? (
                      <div
                        className="nav-link"
                        onClick={() => toggleDropdown(index)}
                      >
                        <div className="nav-main">
                          <Image
                            src={item.icon}
                            alt={item.title}
                            width={20}
                            height={20}
                          />
                          <p className="asideText">{item.title}</p>
                          <FontAwesomeIcon
                            icon={faAngleDown}
                            className={`dropdown-icon ${
                              openIndex === index ? "rotate" : ""
                            }`}
                          />
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        // className={`nav-link ${
                        //   window.location.pathname === item.href ? "active" : ""
                        // }`}
                        className={`nav-link ${pathname === item.href ? "active" : ""}`}
                        >
                        <div className="nav-main">
                          <Image
                            src={item.icon}
                            alt={item.title}
                            width={20}
                            height={20}
                          />
                          <p className="asideText">{item.title}</p>
                        </div>
                      </Link>
                    )}

                    {item.sublinks.length > 0 && openIndex === index && (
                      <ul className="dropdown">
                        {item.sublinks.map((sub, subIndex) => (
                          <li key={subIndex}>
                            <Link
                              href={sub.href}
                              // className={`dropdown-item ${
                              //   window.location.pathname === sub.href
                              //     ? "active"
                              //     : ""
                              // }`}
                              className={`dropdown-item ${pathname === sub.href ? 'active' : ''}`}
                            >
                              {sub.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              {selectedRole === 1 &&
                frontDeskLinks.map((item, index) => (
                  <li key={index} className="nav-item">
                    {item.sublinks.length > 0 ? (
                      <div
                        className="nav-link"
                        onClick={() => toggleDropdown(index)}
                      >
                        <div className="nav-main">
                          <Image
                            src={item.icon}
                            alt={item.title}
                            width={20}
                            height={20}
                          />
                          <p className="asideText">{item.title}</p>
                          <FontAwesomeIcon
                            icon={faAngleDown}
                            className={`dropdown-icon ${
                              openIndex === index ? "rotate" : ""
                            }`}
                          />
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        // className={`nav-link ${
                        //   window.location.pathname === item.href ? "active" : ""
                        // }`}
                        className={`nav-link ${pathname === item.href ? "active" : ""}`}
                      >
                        <div className="nav-main">
                          <Image
                            src={item.icon}
                            alt={item.title}
                            width={20}
                            height={20}
                          />
                          <p className="asideText">{item.title}</p>
                        </div>
                      </Link>
                    )}

                    {item.sublinks.length > 0 && openIndex === index && (
                      <ul className="dropdown">
                        {item.sublinks.map((sub, subIndex) => (
                          <li key={subIndex}>
                            <Link
                              href={sub.href}
                              // className={`dropdown-item ${
                              //   window.location.pathname === sub.href
                              //     ? "active"
                              //     : ""
                              // }`}
                              className={`dropdown-item ${pathname === sub.href ? 'active' : ''}`}
                            >
                              {sub.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              {selectedRole === 2 &&
                housekeeping.map((item, index) => (
                  <li key={index} className="nav-item">
                    {item.sublinks.length > 0 ? (
                      <div
                        className="nav-link"
                        onClick={() => toggleDropdown(index)}
                      >
                        <div className="nav-main">
                          <Image
                            src={item.icon}
                            alt={item.title}
                            width={20}
                            height={20}
                          />
                          <p className="asideText">{item.title}</p>
                          <FontAwesomeIcon
                            icon={faAngleDown}
                            className={`dropdown-icon ${
                              openIndex === index ? "rotate" : ""
                            }`}
                          />
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        // className={`nav-link ${
                        //   window.location.pathname === item.href ? "active" : ""
                        // }`}
                        className={`nav-link ${pathname === item.href ? "active" : ""}`}
                      >
                        <div className="nav-main">
                          <Image
                            src={item.icon}
                            alt={item.title}
                            width={20}
                            height={20}
                          />
                          <p className="asideText">{item.title}</p>
                        </div>
                      </Link>
                    )}

                    {item.sublinks.length > 0 && openIndex === index && (
                      <ul className="dropdown">
                        {item.sublinks.map((sub, subIndex) => (
                          <li key={subIndex}>
                            <Link
                              href={sub.href}
                              // className={`dropdown-item ${
                              //   window.location.pathname === sub.href
                              //     ? "active"
                              //     : ""
                              // }`}
                              className={`dropdown-item ${pathname === sub.href ? 'active' : ''}`}
                            >
                              {sub.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              {selectedRole === 3 &&
                engineering.map((item, index) => (
                  <li key={index} className="nav-item">
                    {item.sublinks.length > 0 ? (
                      <div
                        className="nav-link"
                        onClick={() => toggleDropdown(index)}
                      >
                        <div className="nav-main">
                          <Image
                            src={item.icon}
                            alt={item.title}
                            width={20}
                            height={20}
                          />
                          <p className="asideText">{item.title}</p>
                          <FontAwesomeIcon
                            icon={faAngleDown}
                            className={`dropdown-icon ${
                              openIndex === index ? "rotate" : ""
                            }`}
                          />
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        // className={`nav-link ${
                        //   window.location.pathname === item.href ? "active" : ""
                        // }`}
                        className={`nav-link ${pathname === item.href ? "active" : ""}`}
                      >
                        <div className="nav-main">
                          <Image
                            src={item.icon}
                            alt={item.title}
                            width={20}
                            height={20}
                          />
                          <p className="asideText">{item.title}</p>
                        </div>
                      </Link>
                    )}

                    {item.sublinks.length > 0 && openIndex === index && (
                      <ul className="dropdown">
                        {item.sublinks.map((sub, subIndex) => (
                          <li key={subIndex}>
                            <Link
                              href={sub.href}
                              // className={`dropdown-item ${
                              //   window.location.pathname === sub.href
                              //     ? "active"
                              //     : ""
                              // }`}
                              className={`dropdown-item ${pathname === sub.href ? 'active' : ''}`}
                            >
                              {sub.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
            </ul>
          </nav>
          <button className="menuclose" onClick={closeSidebar}>
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </aside>

        {/* Header */}
        <header>
          <div className="header__content">
            <div>
              <button className="menuSect sideBar" onClick={toggleSidebar}>
                <FontAwesomeIcon icon={faBars} />
              </button>
            </div>
            <div className="header_right">
              <Link
                href={
                  selectedRole === 0
                    ? "/property-management/notification"
                    : selectedRole === 1
                    ? "/front-desk/notification"
                    : selectedRole === 2
                    ? "/house-keeping/notification"
                    : "/engineering/notification"
                }
                className="notifyNumber"
              >
                <FontAwesomeIcon icon={faBell} />
              </Link>
              <div className="userProfile">
                <Image
                  src={
                    user?.profilePicture
                      ? `https://qready-api.deployment-uat.com/${user?.profilePicture}`
                      : images.user
                  }
                  alt=""
                  width={100}
                  height={100}
                />
                <span>
                  <p className="name">{user.fullName}</p>
                  <Link
                    href={
                      selectedRole === 0
                        ? "/property-management/profile"
                        : selectedRole === 1
                        ? "/front-desk/profile"
                        : selectedRole === 2
                        ? "/house-keeping/profile"
                        : "/engineering/profile"
                    }
                    className="links"
                  >
                    View Profile
                  </Link>
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="contentBody">{children}</main>
      </div>
    </>
  );
};

export default DashboardLayout;
