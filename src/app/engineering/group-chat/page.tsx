"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import images from "../../../../public/assets/images";
import "react-calendar/dist/Calendar.css";
import { Col, Row } from "react-bootstrap";
import Chatbox from "@/app/component/Chatbox";
import MessageBox from "@/app/component/MessageBox";
import { useState } from "react";
import ChatInbox from "@/app/component/ChatInbox";

export default function GroupChat() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const chatId = searchParams.get("id");
  const chatName = searchParams.get("name");
  const [selectedChat, setSelectedChat]= useState(null)

  const nextPage = () => {
    router.push("/property-management/taskDetails");
  };

  return (
    <DashboardLayout>
      <h2 className="heading">Chat</h2>
      <Row>
        <Col lg={5} md={6}>
          <ChatInbox
            isGroupScreen={true}
            viewType="detailed"
            // navigateTo="/front-desk/group-chat" 
            onChatSelect={(chatData:any) => {
              console.log("Selected Chat:", chatData);
              setSelectedChat(chatData)
            }}
          />
        </Col>
        <Col lg={7} md={6}>
          <MessageBox addMembers={false} chatId={chatId} chatName={chatName} chatData={selectedChat}/>
        </Col>
      </Row>
    </DashboardLayout>
  );
}
