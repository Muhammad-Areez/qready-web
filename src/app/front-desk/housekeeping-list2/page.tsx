"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useState } from "react";
import Tabs from "@/app/component/Tabs";
import Accordion from "@/app/component/Accordion";
import { Button } from "react-bootstrap";
export default function HousekeepingList() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  const nextPage = () => {
    router.push("/property-management/boiler-details");
  };
  const nextPage2 = () => {
    router.push("/property-management/water-softner-details");
  };
  const nextPage3 = () => {
    router.push("/property-management/pumps");
  };

  const accordionData = [
    {
      title: "Dusting",
      content: (
        <ul>
          <li>
            Dust all surfaces, including furniture, shelves, and light fixtures.
          </li>
          <li>
            Dust all surfaces, including furniture, shelves, and light fixtures.
          </li>
          <li>
            Dust all surfaces, including furniture, shelves, and light fixtures.
          </li>
          <li>
            Dust all surfaces, including furniture, shelves, and light fixtures.
          </li>
        </ul>
      ),
    },
    {
      title: "Sanitization",
      content: (
        <ul>
          <li>Wipe down high-touch surfaces with disinfectant.</li>
          <li>Sanitize bathroom sinks, counters, and toilet handles.</li>
          <li>Replace used towels and linens with fresh ones.</li>
        </ul>
      ),
    },
    {
      title: "Restocking",
      content: (
        <ul>
          <li>Wipe down high-touch surfaces with disinfectant.</li>
          <li>Sanitize bathroom sinks, counters, and toilet handles.</li>
          <li>Replace used towels and linens with fresh ones.</li>
        </ul>
      ),
    },
    {
      title: "Dusting",
      content: (
        <ul>
          <li>
            Dust all surfaces, including furniture, shelves, and light fixtures.
          </li>
          <li>
            Dust all surfaces, including furniture, shelves, and light fixtures.
          </li>
          <li>
            Dust all surfaces, including furniture, shelves, and light fixtures.
          </li>
          <li>
            Dust all surfaces, including furniture, shelves, and light fixtures.
          </li>
        </ul>
      ),
    },
    {
      title: "Sanitization",
      content: (
        <ul>
          <li>Wipe down high-touch surfaces with disinfectant.</li>
          <li>Sanitize bathroom sinks, counters, and toilet handles.</li>
          <li>Replace used towels and linens with fresh ones.</li>
        </ul>
      ),
    },
    {
      title: "Restocking",
      content: (
        <ul>
          <li>Wipe down high-touch surfaces with disinfectant.</li>
          <li>Sanitize bathroom sinks, counters, and toilet handles.</li>
          <li>Replace used towels and linens with fresh ones.</li>
        </ul>
      ),
    },
  ];
  // Tabs Data
  const tabsData = [
    {
      label: "Deluxe Room",
      content: <Accordion data={accordionData} />,
    },
    {
      label: "Family Room",
      content: <Accordion data={accordionData} />,
    },
    {
      label: "Suite",
      content: <Accordion data={accordionData} />,
    },
    {
      label: "Quad Room",
      content: <Accordion data={accordionData} />,
    },
    {
      label: "King Room",
      content: <Accordion data={accordionData} />,
    },
  ];

  return (
    <DashboardLayout>
      <div className="bg">
        <h2 className="heading my-3">Housekeeping To-Do-List</h2>
        <p className="desc mb-2">
          Here’s a comprehensive list of tasks to keep you on track. Review and
          manage your daily responsibilities effortlessly.
        </p>
        <div className="searchField mb-2">
          <Image src={images.searchIcon} alt="Search" />
          <input type="search" placeholder="Search here" />
        </div>
        <Tabs tabsData={tabsData} />
      </div>
    </DashboardLayout>
  );
}
