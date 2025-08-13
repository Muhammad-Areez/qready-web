import { getToken } from "firebase/messaging";
import { messaging } from "./firebase"; 
import { store } from "../redux";
import { setFcmToken } from "../redux/slices/userSlice";

export const requestFirebaseNotificationPermission = async (): Promise<string | null> => {
  try {
    const permission = await Notification.requestPermission();
    console.log(permission)
    if (permission !== "granted") {
      console.warn("Notification permission not granted.");
      return null;
    }
    const token = await getToken(messaging, {
      vapidKey: "BNC_fc4NFVoKF-1aTgC-eBrXrDPB94Zzrg1_F4Q4lWC_oyjLwFXh_I1xBULR4RLNwLp0K3aW5AcR_FN3b_Nltfk",
    });

    console.log("FCM token:", token);
    store.dispatch(setFcmToken(token))
    return token;
  } catch (error) {
    console.error("An error occurred while retrieving token.", error);
    return null;
  }
};
