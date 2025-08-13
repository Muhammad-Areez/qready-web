import Link from "next/link";
import React from "react";
import images from "../../../public/assets/images";
import Image from "next/image";
import { onMessage } from "firebase/messaging";
import { messaging } from "../../../public/firebase";
const NotificationCard = ({ para, desc }) => {
  return (
    <div className="messages d_flex">
      <div className="d_flexBetween">
        <p className="para">{para}</p>
        <p className="desc">{desc}</p>
      </div>
      <Link className="deleteMsg d_flex" href={""}>
        <Image src={images.del} alt="Delete" />Delete
      </Link>
    </div>
  );
};

export default NotificationCard;
