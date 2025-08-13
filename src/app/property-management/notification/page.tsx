"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import NotificationCard from "@/app/component/Notification";
import Tabs from "@/app/component/Tabs";
import { Button } from "react-bootstrap";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import React, { useState, useEffect, useMemo } from "react";
import { onMessage } from "firebase/messaging";
import { messaging } from "../../../../public/firebase";
export default function Notification() {
  const router = useRouter();
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    const { response, error } = await apiHelper(
      "GET",
      "notifications",
      {},
      null
    );
    if (response) {
      setNotifications(response.data?.data.results || []);
    } else {
      setNotifications([]);
      toast.error("Failed to fetch notifications");
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  useEffect(() => {
    const unsubscribe = onMessage(messaging, (payload) => {
      console.log("Foreground notification received:", payload);
  
      const newNotification = {
        _id: Date.now().toString(), // temporary unique ID
        title: payload.notification?.title || "New Message",
        createdAt: new Date().toISOString(),
        is_read: false,
      };
  
      setNotifications((prev) => [newNotification, ...prev]);
  
      toast.info(payload.notification?.title);
    });
  
    return () => unsubscribe();
  }, []);
  // Categorize notifications
  const allNotifications = notifications;
  const readNotifications = notifications.filter(
    (item) => item.is_read === true
  );
  const unreadNotifications = notifications.filter(
    (item) => item.is_read === false
  );

  const renderNotificationCards = (list) =>
    list.length > 0 ? (
      list.map((item) => (
        <NotificationCard
          key={item._id}
          para={item.title}
          desc={new Date(item.createdAt).toLocaleString()} 
        />
      ))
    ) : (
      <p className="text-muted">No notifications found.</p>
    );

  const tabsData = [
    {
      label: "All",
      content: renderNotificationCards(allNotifications),
    },
    {
      label: "Read",
      content: renderNotificationCards(readNotifications),
    },
    {
      label: "Unread",
      content: renderNotificationCards(unreadNotifications),
    },
  ];

  return (
    <DashboardLayout>
      <div className="bg Notification_Wrapper">
        <div className="d_flexBetween">
          <h2 className="heading my-3">Notification</h2>
          <Button className="cta" onClick={() => setNotifications([])}>
            Clear All
          </Button>
        </div>
        <Tabs tabsData={tabsData} />
      </div>
    </DashboardLayout>
  );
}
