// src/socket.ts
import ioClient from "socket.io-client";

const socket = ioClient("https://qready-api.deployment-uat.com"); // Change to your backend URL

export default socket;
