"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import ListingTable from "@/app/component/ListingTable";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useState, useEffect } from "react";
import GlobalModal from "@/app/component/GlobalModal";
import Tabs from "@/app/component/Tabs";
import "react-calendar/dist/Calendar.css";
import { format } from "date-fns";
import Calendar from "react-calendar";
import { Tab, Nav, Row, Col } from "react-bootstrap";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import NotificationTabComp from "@/app/component/NotificationTabComp";
import DailyTaskDetails from "../dailyTaskDetails/page";
import ChangePassword from "@/app/component/ChangePassword";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import debounce from "lodash/debounce";
import { useDispatch } from "react-redux";
import { setLogout } from "../../../../redux/slices/userSlice";

export default function Settings() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [activeTab, setActiveTab] = useState("change-password");
  const dispatch = useDispatch();

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };
  const nextPage2 = () => {
    router.push("/property-management/edit-employees");
  };
  const loginPage = () => {
    router.push("/auth/login");
  };
  const nextPage3 = () => {
    router.push("/property-management/employeeDetails");
  };
  // Function to render action buttons
  const renderActions = () => (
    <div className="deleteId">
      <button className="actionBtn">
        <Image src={images.edit} alt="Edit" width={20} height={20} />
      </button>
    </div>
  );
  const nextPage = () => {
    router.push("/property-management/addHs-engineers");
  };
  const [activeKey, setActiveKey] = useState("terms-conditions");
  const [termsData, setTermsData] = useState("");
  const [privacyData, setPrivacyData] = useState("");

  const fetchDocument = async (type) => {
    try {
      const { response, error } = await apiHelper(
        "GET",
        `/settings/document?type=${type}`,
        {},
        null
      );

      if (response?.data) {
        if (type === "terms") setTermsData(response.data.data);
        else if (type === "privacy") setPrivacyData(response.data.data);
      } else if (error) {
        toast.error(
          error?.response?.data?.message || "Failed to fetch document"
        );
      }
    } catch (err) {
      toast.error("Unexpected error occurred");
      console.error(`Error fetching ${type} document:`, err);
    }
  };

  useEffect(() => {
    console.log("activeKey", activeTab);
    if (activeTab === "terms-conditions" && !termsData) {
      fetchDocument("terms");
    } else if (activeTab === "privacy-policy" && !privacyData) {
      fetchDocument("privacy");
    }
  }, [activeTab]);

  const handleLogout = async () => {
    try {
      const { response, error } = await apiHelper(
        "POST",
        "settings/logout",
        {},
        null
      );
      if (response) {
        toast.success("Logged out successfully");
        dispatch(setLogout());
        setTimeout(() => {
          router.push("/auth/login");
        }, 2000);
      } else {
        toast.error(error?.response?.data?.message || "Failed to logout");
      }
    } catch (err) {
      toast.error("Unexpected error occurred");
      console.error("Exception:", err);
    }
  };

  const [userSettingsOpen, setUserSettingsOpen] = useState(true);
  const [inboxSettingsOpen, setinboxSettingsOpen] = useState(true);
  const [accountSettingsOpen, setAccountSettingsOpen] = useState(true);
  // const tabsData = [
  //   {
  //     label: "All",
  //     content: (
  //       <ListingTable
  //         heading={false}
  //         columns={employeeColumns2}
  //         data={employeeData2}
  //         onRowClick={nextPage3}
  //         showButton={false}
  //       />
  //     ),
  //   },
  //   {
  //     label: "Housekeeping Staff",
  //     content: (
  //       <ListingTable
  //         heading={false}
  //         columns={employeeColumns2}
  //         data={employeeData2}
  //         onRowClick={nextPage3}
  //         showButton={false}
  //       />
  //     ),
  //   },
  //   {
  //     label: "Engineering Staff",
  //     content: (
  //       <ListingTable
  //         heading={false}
  //         columns={employeeColumns2}
  //         data={employeeData2}
  //         onRowClick={nextPage3}
  //         showButton={false}
  //       />
  //     ),
  //   },
  //   {
  //     label: "Front Desk Staff",
  //     content: (
  //       <ListingTable
  //         heading={false}
  //         columns={employeeColumns2}
  //         data={employeeData2}
  //         onRowClick={nextPage3}
  //         showButton={false}
  //       />
  //     ),
  //   },
  // ];

  return (
    <DashboardLayout>
      <div className="bg settingWrapper">
        <Row>
          <Tab.Container
            activeKey={activeTab}
            onSelect={(k) => setActiveTab(k || "change-password")}
          >
            {/* <Row> */}
            <Col xs={12} md={3} sm={3}>
              <div className=" border-end">
                <h2 className="heading my-3">Profile Management</h2>
                <Nav className="flex-column gap-2 mt-3">
                  <Nav.Item>
                    <Nav.Link
                      onClick={() => setUserSettingsOpen(!userSettingsOpen)}
                      className={"text-secondary"}
                    >
                      User Settings
                    </Nav.Link>

                    {userSettingsOpen && (
                      <div className="subLinks2">
                        {/* <Nav.Item className="my-2">
                          <Nav.Link
                            eventKey="user-settings"
                            className={
                              activeTab === "user-settings"
                                ? "fw-bold text-danger"
                                : "text-secondary"
                            }
                          >
                            <Image
                              src={require("../../../../public/assets/images/user-vector.png")}
                              alt="user-vector"
                              className="me-2"
                            />
                            User Management
                          </Nav.Link>
                        </Nav.Item> */}
                        <Nav.Item className="mt-2">
                          <Nav.Link
                            eventKey="change-password"
                            className={
                              activeTab === "change-password"
                                ? "fw-bold text-danger"
                                : "text-secondary"
                            }
                          >
                            <Image
                              src={require("../../../../public/assets/images/key-vector.png")}
                              alt="key-vector"
                              className="me-2"
                            />
                            Change Password
                          </Nav.Link>
                        </Nav.Item>
                      </div>
                    )}
                  </Nav.Item>

                  <Nav.Item>
                    <Nav.Link
                      onClick={() => setinboxSettingsOpen(!inboxSettingsOpen)}
                      className={"text-secondary"}
                    >
                      Inbox Settings
                    </Nav.Link>
                    {inboxSettingsOpen && (
                      <div className="subLinks2">
                        <Nav.Item className="mt-2">
                          <Nav.Link
                            eventKey="notification-settings"
                            className={
                              activeTab === "notification-settings"
                                ? "fw-bold text-danger"
                                : "text-secondary"
                            }
                          >
                            <Image
                              src={require("../../../../public/assets/images/noti-vector.png")}
                              alt="notifiction-vector"
                              className="me-2"
                            />
                            Notifications
                          </Nav.Link>
                        </Nav.Item>
                      </div>
                    )}
                  </Nav.Item>

                  <Nav.Item className="mb-2">
                    <Nav.Link className={"text-secondary"}>
                      Account Settings
                    </Nav.Link>
                    {accountSettingsOpen && (
                      <div className="subLinks2">
                        <Nav.Item className="my-2">
                          <Nav.Link
                            eventKey="terms-conditions"
                              href="https://myqready.com/terms-and-conditions/"
                            className={
                              activeTab === "terms-conditions"
                                ? "fw-bold text-danger"
                                : "text-secondary"
                            }
                          >
                            <Image
                              src={require("../../../../public/assets/images/terms-vector.png")}
                              alt="terms-vector"
                              className="me-2"
                            />
                            Terms and Conditions
                          </Nav.Link>
                        </Nav.Item>
                        <Nav.Item className="my-2">
                          <Nav.Link
                            eventKey="privacy-policy"
                            href="https://myqready.com/privacy-policy/"
                            className={
                              activeTab === "privacy-policy"
                                ? "fw-bold text-danger"
                                : "text-secondary"
                            }
                          >
                            <Image
                              src={require("../../../../public/assets/images/privacy-vector.png")}
                              alt="privacy-vector"
                              className="me-2"
                            />
                            Privacy and Policy
                          </Nav.Link>
                        </Nav.Item>
                        <Nav.Item className="my-2">
                          <Nav.Link
                            eventKey="Logout"
                            className={"fw-bold text-danger"}
                            onClick={handleLogout}
                          >
                            <Image
                              src={require("../../../../public/assets/images/logout-vector.png")}
                              alt="Logout-vector"
                              className="me-2"
                            />
                            Logout
                          </Nav.Link>
                        </Nav.Item>
                      </div>
                    )}
                  </Nav.Item>
                </Nav>
              </div>
            </Col>

            <Col xs={12} md={9} sm={9}>
              <Tab.Content className="">
                {/* <Tab.Pane eventKey="user-settings">
                  <div className="d-flex justify-content-between align-items-center">
                    <h2 className="heading my-3">User Management</h2>
                    <button className="btn bg-custom-brown" onClick={nextPage}>
                      Add Employee
                    </button>
                  </div>
                  <div className="searchField d-flex align-items-center">
                    <Image
                      src={images.searchIcon}
                      alt="Search"
                      className="me-2"
                    />
                    <input
                      type="search"
                      className="form-control"
                      placeholder="Search employees here"
                    />
                  </div>
                  <Tabs tabsData={tabsData} showFilterOptions={true} />
                </Tab.Pane> */}
                {/* 
                <Tab.Pane eventKey="inbox-settings">
                  <div className="d-flex justify-content-between align-items-center">
                    <h2 className="heading my-3">Inbox Management</h2>
                    <button className="btn bg-custom-brown">
                      Add Employee
                    </button>
                  </div>
                  <div className="searchField d-flex align-items-center">
                    <Image
                      src={images.searchIcon}
                      alt="Search"
                      className="me-2"
                    />
                    <input
                      type="search"
                      className="form-control"
                      placeholder="Search employees here"
                    />
                  </div>
                  <Tabs tabsData={tabsData} showFilterOptions={true} />
                </Tab.Pane> */}

                {/* <Tab.Pane eventKey="account-settings">
                  <div className="d-flex justify-content-between align-items-center">
                    <h2 className="heading my-3">Account Management</h2>
                    <button className="btn bg-custom-brown">
                      Add Employee
                    </button>
                  </div>
                  <div className="searchField d-flex align-items-center">
                    <Image
                      src={images.searchIcon}
                      alt="Search"
                      className="me-2"
                    />
                    <input
                      type="search"
                      className="form-control"
                      placeholder="Search employees here"
                    />
                  </div>
                  <Tabs tabsData={tabsData} showFilterOptions={true} />
                </Tab.Pane> */}

                <Tab.Pane eventKey="notification-settings">
                  <NotificationTabComp />
                </Tab.Pane>
                <Tab.Pane eventKey="change-password">
                  <ChangePassword />
                </Tab.Pane>
                <Tab.Pane eventKey="terms-conditions">
                  <div dangerouslySetInnerHTML={{ __html: termsData }} />
                </Tab.Pane>
                <Tab.Pane eventKey="privacy-policy">
                  <div dangerouslySetInnerHTML={{ __html: privacyData }} />
                </Tab.Pane>
              </Tab.Content>
            </Col>
            {/* </Row> */}
          </Tab.Container>
        </Row>
      </div>

      {/* Global Modal for Confirm Delete */}
      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={false}
        modalBodyClass="remove-modal-main"
      >
        <div className="remove-modal">
          <h5>Remove Credentials</h5>
          <p>Are you sure you want to remove these credentials?</p>
          <div>
            <button onClick={toggleModal}>Cancel</button>
            <button onClick={toggleModal}>Remove</button>
          </div>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}
