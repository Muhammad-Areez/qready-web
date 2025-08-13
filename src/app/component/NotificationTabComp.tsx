// import { useState } from "react";
// import { Form } from "react-bootstrap";
// import { apiHelper } from "../../../services";
// import { toast } from "react-toastify";
// import { useDispatch, useSelector } from "react-redux";
// import { setLogin, setToken, setUser } from "../../../redux/slices/userSlice";

// const NotificationTabComp = () => {
//   const [settings, setSettings] = useState({
//     reportedIssues: false,
//     newMessages: false,
//     privacyUpdates: false,
//     systemUpdates: false,
//     securityAlerts: false,
//     textNotifications: false,
//     emailNotifications: false,
//   });
//   const dispatch = useDispatch()

//   const toggleSetting = async (key: string) => {
//     const newValue = !settings[key as keyof typeof settings];

//     const { response, error } = await apiHelper(
//       "PATCH",
//       "settings/toggle-notification",
//       {},
//       {
//         type: key,
//       }
//     );

//     if (response) {
//       const { message, data } = response.data;
//       setSettings((prev) => ({
//         ...prev,
//         [key]: data[key],
//       }));
//       toast.success(message);
//       dispatch(setUser(userData));
//     } else {
//       toast.error(error || "Failed to update notification setting.");
//     }
//   };

//   return (
//     <div className="container mt-0 p-4 rounded bg-light">
//       <h2 className="heading2">Notifications</h2>
//       <p className="desc">
//         Stay up-to-date with the latest activities and updates. Customize your
//         notification preferences to ensure you never miss important information.
//       </p>

//       <div className="list-group border-0">
//         {[
//           {
//             key: "reportedIssues",
//             label: "Receive Notifications For Reported Issues",
//             desc: "Get notified immediately when an issue is reported by housekeeping or engineering staff.",
//           },
//           {
//             key: "newMessages",
//             label: "Receive Notifications For New Messages",
//             desc: "Get alerted when you receive a new message in the chat.",
//           },
//           {
//             key: "privacyUpdates",
//             label: "Receive Notifications For Privacy Policy Updates",
//             desc: "Stay informed about any changes to the privacy policy.",
//           },
//           {
//             key: "systemUpdates",
//             label: "System Updates",
//             desc: "Get notified about platform updates and new features.",
//           },
//           {
//             key: "securityAlerts",
//             label: "Security Alerts",
//             desc: "Receive instant alerts in case of security breaches or critical events. Safety first!",
//           },
//           {
//             key: "textNotifications",
//             label: "Text",
//             desc: "Pause text notifications and enjoy uninterrupted moments.",
//           },
//           {
//             key: "emailNotifications",
//             label: "Email",
//             desc: "Pause email notifications and reclaim your inbox for moments of calm.",
//           },
//         ].map(({ key, label, desc }) => (
//           <div
//             key={key}
//             className="d-flex justify-content-between align-items-center border-bottom py-3"
//           >
//             <div>
//               <h6 className="mb-1 fw-bold">{label}</h6>
//               <p className="text-muted small mb-0">{desc}</p>
//             </div>
//             <Form.Check
//               type="switch"
//               checked={settings[key as keyof typeof settings]}
//               onChange={() => toggleSetting(key)}
//               className="form-switch"
//               style={{ transform: "scale(1.2)" }}
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default NotificationTabComp;
import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { apiHelper } from "../../../services";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../../../redux/slices/userSlice";

const NotificationTabComp = () => {
  const user = useSelector((state: any) => state.user?.user);
  const dispatch = useDispatch();

  const [settings, setSettings] = useState({
    reportedIssues: false,
    newMessages: false,
    privacyUpdates: false,
    systemUpdates: false,
    securityAlerts: false,
    textNotifications: false,
    emailNotifications: false,
  });

  useEffect(() => {
    if (user?.notificationSettings) {
      setSettings(user.notificationSettings);
    }
  }, [user]);

  const toggleSetting = async (key: string) => {
    const newValue = !settings[key as keyof typeof settings];
    const prevSettings = { ...settings };

    const optimisticSettings = {
      ...settings,
      [key]: newValue,
    };

    setSettings(optimisticSettings);
    dispatch(setUser({ ...user, notificationSettings: optimisticSettings }));

    const { response, error } = await apiHelper(
      "PATCH",
      "settings/toggle-notification",
      {},
      { type: key }
    );

    if (response) {
      toast.success(response.data.message);
    } else {
      // Rollback on error
      setSettings(prevSettings);
      dispatch(setUser({ ...user, notificationSettings: prevSettings }));
      toast.error(error || "Failed to update notification setting.");
    }
  };

  return (
    <div className="container mt-0 p-4 rounded bg-light">
      <h2 className="heading2">Notifications</h2>
      <p className="desc">
        Stay up-to-date with the latest activities and updates. Customize your
        notification preferences to ensure you never miss important information.
      </p>

      <div className="list-group border-0">
        {[
          {
            key: "reportedIssues",
            label: "Receive Notifications For Reported Issues",
            desc: "Get notified immediately when an issue is reported by housekeeping or engineering staff.",
          },
          {
            key: "newMessages",
            label: "Receive Notifications For New Messages",
            desc: "Get alerted when you receive a new message in the chat.",
          },
          {
            key: "privacyUpdates",
            label: "Receive Notifications For Privacy Policy Updates",
            desc: "Stay informed about any changes to the privacy policy.",
          },
          {
            key: "systemUpdates",
            label: "System Updates",
            desc: "Get notified about platform updates and new features.",
          },
          {
            key: "securityAlerts",
            label: "Security Alerts",
            desc: "Receive instant alerts in case of security breaches or critical events. Safety first!",
          },
          {
            key: "textNotifications",
            label: "Text",
            desc: "Pause text notifications and enjoy uninterrupted moments.",
          },
          {
            key: "emailNotifications",
            label: "Email",
            desc: "Pause email notifications and reclaim your inbox for moments of calm.",
          },
        ].map(({ key, label, desc }) => (
          <div
            key={key}
            className="d-flex justify-content-between align-items-center border-bottom py-3"
          >
            <div>
              <h6 className="mb-1 fw-bold">{label}</h6>
              <p className="text-muted small mb-0">{desc}</p>
            </div>
            <Form.Check
              type="switch"
              checked={settings[key as keyof typeof settings]}
              onChange={() => toggleSetting(key)}
              className="form-switch"
              style={{ transform: "scale(1.2)" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationTabComp;
