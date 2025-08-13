"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const ChatGroup = ({ title, desc, groupIcon, members, navigateTo, groupDetails }) => {
  const router = useRouter();
  console.log('groupDetails', groupDetails)

  const handleClick = () => {
    if (navigateTo) {
      router.push(`${navigateTo}?id=${groupDetails?.id}&name=${groupDetails?.title}&isGroup=true`);
    }
  };

  return (
    <div className="group_box" onClick={handleClick} style={{ cursor: "pointer" }}>
      <div className="d_flex">
        <span className="groupIcon">
          <Image src={groupIcon} alt="group icon" />
        </span>
        <span className="details">
          <p className="title2">{title}</p>
          <p className="desc">{desc}</p>
        </span>
      </div>
      <div className="members">
        {members.map((member, index) => (
          <Image key={index} src={member} alt="member icon" className="memberImages" />
        ))}
      </div>
    </div>
  );
};

export default ChatGroup;
