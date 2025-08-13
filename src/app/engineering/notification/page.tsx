'use client';
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import NotificationCard from "@/app/component/Notification";
import Tabs from "@/app/component/Tabs";
import { Button } from "react-bootstrap";
export default function Notification() {

  // Tabs Data
  const tabsData = [
    {
      label: "All",
      content: (
        <>
          <NotificationCard
            para="A housekeeper has reported that the AC in Room 302 is not cooling properly. Immediate action is required."
            desc="9:00 pm"
          />
          <NotificationCard
            para="Housekeeper has identified a leak in the bathroom of Room 405. The leak is coming from the sink, causing water to pool on the floor. Immediate action is required."
            desc="9:00 pm"
          />
          <NotificationCard
            para="The front desk has marked Room 302 as checked-out. This room is now available for cleaning."
            desc="9:00 pm"
          />
          <NotificationCard
            para="Housekeeper has reported a malfunctioning light fixture in the hallway near Room 202. The light is flickering intermittently, posing a safety hazard to guests and staff. Immediate action is required."
            desc="9:00 pm"
          />
        </>
      ),
    },
    {
      label: "Read",
      content: (
        <>
          <NotificationCard
            para="A housekeeper has reported that the AC in Room 302 is not cooling properly. Immediate action is required."
            desc="9:00 pm"
          />
          <NotificationCard
            para="Housekeeper has identified a leak in the bathroom of Room 405. The leak is coming from the sink, causing water to pool on the floor. Immediate action is required."
            desc="9:00 pm"
          />
        </>
      ),
    },
    {
      label: "Unread",
      content: (
        <>
          <NotificationCard
            para="A housekeeper has reported that the AC in Room 302 is not cooling properly. Immediate action is required."
            desc="9:00 pm"
          />
          <NotificationCard
            para="Housekeeper has identified a leak in the bathroom of Room 405. The leak is coming from the sink, causing water to pool on the floor. Immediate action is required."
            desc="9:00 pm"
          />
          <NotificationCard
            para="The front desk has marked Room 302 as checked-out. This room is now available for cleaning."
            desc="9:00 pm"
          />
        </>
      ),
    },
  ];
  return (
    <DashboardLayout>
      <div className="bg Notification_Wrapper">
        <div className="d_flexBetween">
          <h2 className="heading my-3">Notification</h2>
          <Button className="cta">Clear All</Button>
        </div>
        <Tabs tabsData={tabsData} />
      </div>
    </DashboardLayout>
  );
}
