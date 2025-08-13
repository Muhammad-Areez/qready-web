"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Back from "@/app/component/Back";
import "react-calendar/dist/Calendar.css";
import MessageBox from "@/app/component/MessageBox";
import { useSearchParams } from "next/navigation";

export default function PersonalChat() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const chatId = searchParams.get("id");
  const chatName = searchParams.get("name");

  const nextPage = () => {
    router.push("/property-management/taskDetails");
  };
  const chatData = [
    {
      id: 1,
      img: "/assets/images/chat1.png",
      title: "Ethan Liam",
      date: "11 May, 2024",
      description: "Housekeeping Manager",
    },
    {
      id: 2,
      img: "/assets/images/chat2.png",
      title: "Sophia Ava",
      date: "12 May, 2024",
      description: "Project Manager",
    },
    {
      id: 3,
      img: "/assets/images/chat3.png",
      title: "Liam Noah",
      date: "13 May, 2024",
      description: "Software Engineer",
    },
    {
      id: 4,
      img: "/assets/images/chat4.png",
      title: "Olivia Emma",
      date: "14 May, 2024",
      description: "Graphic Designer",
    },
    {
      id: 5,
      img: "/assets/images/chat3.png",
      title: "Liam Noah",
      date: "13 May, 2024",
      description: "Software Engineer",
    },
    {
      id: 6,
      img: "/assets/images/chat4.png",
      title: "Olivia Emma",
      date: "14 May, 2024",
      description: "Graphic Designer",
    },
  ];
  const groupData = [
    {
      id: 7,
      img: "/assets/images/groupChat1.png",
      title: "Housekeeping Department",
      date: "11 May, 2024",
      description: "Lorem Ipsum Dolor Sit Amet Consectetur.",
    },
    {
      id: 8,
      img: "/assets/images/groupChat2.png",
      title: "Engineering Department",
      date: "11 May, 2024",
      description: "Lorem Ipsum Dolor Sit Amet Consectetur.",
    },
    {
      id: 9,
      img: "/assets/images/groupChat3.png",
      title: "Engineering Department",
      date: "11 May, 2024",
      description: "Lorem Ipsum Dolor Sit Amet Consectetur.",
    },
  ];
  return (
    <DashboardLayout>
      <h2 className="heading">Chat</h2>
      <Back title={"Back to Employee Credentials Generation"} />
      <div className="bg mt-3">
        <MessageBox  addMembers={false}
  chatId={chatId}
  chatName={chatName}/>
      </div>
    </DashboardLayout>
  );
}
