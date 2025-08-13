"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";
import DashboardLayout from "../../component/DashboardLayout";
import Employes from "../../component/Employes";
import images from "../../../../public/assets/images";
import { useRouter } from "next/navigation";
import { Button } from "react-bootstrap";
import Schedule from "../../component/schedule";
import GlobalModal from "../../component/GlobalModal";
import { useState, useEffect } from "react";
import Link from "next/link";
import EmployeesTable from "../../component/EmployeesTable";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { clearTaskFormDraft } from "../../../../redux/slices/userSlice";
export default function Home() {
  const router = useRouter();
  const [engineering, setEngineering] = useState(false);
  const nextPage = () => {
    router.push("/property-management/add-employees");
  };

  const nextPage2 = (id) => {
    console.log("id", id);
    router.push(`/property-management/employeeDetails?id=${id}`);
  };
  const [modalOpen, setModalOpen] = useState(false);
  const [modalOpen2, setModalOpen2] = useState(false);
  const dispatch = useDispatch();
  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  const openSecondModal = () => {
    setModalOpen(false); // Close first modal
    setModalOpen2(true); // Open second modal
  };
  const [supervisorCount, setSupervisorCount] = useState(0);
  const [employeeCount, setEmployeeCount] = useState(0);
  const [count, setCount] = useState(null);

  const closeSecondModal = () => {
    setModalOpen2(false);
  };
  const getEmployees = async () => {
    try {
      const [supervisorRes, employeeRes] = await Promise.all([
        apiHelper("GET", "profiles/count?role=propertyManagers", {}, null),
        apiHelper("GET", "profiles/count?role=employees", {}, null),
      ]);

      if (supervisorRes.response) {
        const data = supervisorRes.response.data.data.global;
        setSupervisorCount(
          data.frontDeskSupervisors +
            data.housekeepingSupervisors +
            data.engineeringSupervisors +
            data.propertyManagers
        );
      } else {
        toast.error("Failed to fetch supervisor count.");
      }

      if (employeeRes.response) {
        setEmployeeCount(employeeRes.response.data.data.global.employees);
      } else {
        toast.error("Failed to fetch employee count.");
      }
    } catch (error) {
      toast.error("Error fetching profile counts.");
    }
  };
  useEffect(() => {
    getEmployees();
  }, []);

  return (
    <DashboardLayout>
      <div className="homePage">
        <div className="d_flexBetween usersHead">
          <div style={{ display: "flex", gap: "10px" }}>
            <Employes
              image={images.user1}
              name={supervisorCount}
              desc="Managers"
            />
            <Employes
              image={images.user2}
              name={employeeCount}
              desc="Employees"
            />
          </div>
          <Button className="cta mt-2" onClick={toggleModal}>
            <Image src={images.add} alt="Go Back" />
            Create Task
          </Button>
        </div>
        <Schedule hasTasks={false} />
        <div className="bg">
          <EmployeesTable
            heading="Employee Credentials Management"
            buttonText="Add Employee"
            buttonRoute="/property-management/add-employees"
            onRowClick={nextPage2}
            // showViewDetails={true}
          />
        </div>
      </div>

      {/* First Modal */}
      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={true}
        modalBodyClass="create-task-modal"
      >
        <div className="ctask-modal-inner">
          <p>For which department would you like to create a task?</p>
          <div>
            <Link
              href={{
                pathname: "/property-management/newTask",
                query: { isHousekeeping: true },
              }}
              onClick={() => {
                dispatch(clearTaskFormDraft());
                setEngineering(false);
              }}
            >
              For Housekeeping
            </Link>
            <Link
              href={"#"}
              onClick={(e) => {
                e.preventDefault();
                openSecondModal();
                setEngineering(true);
                dispatch(clearTaskFormDraft());
              }}
            >
              For Engineering
            </Link>
          </div>
        </div>
      </GlobalModal>

      {/* Second Modal */}
      <GlobalModal
        isOpen={modalOpen2}
        onClose={closeSecondModal}
        closeBtn={true}
        modalBodyClass="create-task-modal"
      >
        <div className="ctask-modal-inner">
          <p>Would you like to create a task for:</p>
          <div>
            <Link
              href={{
                pathname: "/property-management/newTask",
                query: { isHousekeeping: false },
              }}
              onClick={() => {
                dispatch(clearTaskFormDraft());
                setEngineering(false);
              }}
            >
              Room
            </Link>
            <Link
              href={{
                pathname: "/property-management/equipment-newTask",
                query: { isEngineering: true },
              }}
              onClick={() => {
                dispatch(clearTaskFormDraft());
                setEngineering(true);
              }}
            >
              Equipment
            </Link>
          </div>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}
