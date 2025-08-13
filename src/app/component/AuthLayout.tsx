import React, { useEffect } from "react";
import images from "../../../public/assets/images";
import Image from "next/image";
import { requestFirebaseNotificationPermission } from "../../../public/notificationService";

const AuthLayout: React.FC<{ children: any }> = ({ children }) => {
  useEffect(() => {
    requestFirebaseNotificationPermission();
  }, []);
  return (
    <div className="loginSection d_flex">
      <div className="rightCol">{children}</div>
      <div className="leftCol">
        <Image src={images.logo} alt="" />
      </div>
    </div>
  );
};

export default AuthLayout;
