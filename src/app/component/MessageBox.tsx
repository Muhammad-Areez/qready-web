import { useEffect, useRef, useState, KeyboardEvent } from "react";
import Image from "next/image";
import images from "../../../public/assets/images";
import { Button } from "react-bootstrap";
import GlobalModal from "@/app/component/GlobalModal";
import { io, Socket } from "socket.io-client";
import { useSelector } from "react-redux";
import { useSearchParams } from "next/navigation";

const SOCKET_URL = "https://qready-api.deployment-uat.com";

interface ChatUser {
  _id: string;
  fullName: string;
  email: string;
}

interface RawMessage {
  _id: string;
  senderId: ChatUser | string;
  receiverId: ChatUser | string;
  message: string;
  createdAt: string;
}

interface Message {
  type: "sent" | "received";
  text: string;
  time: string;
}

interface ChatData {
  id: string;
  title?: string;
  [key: string]: any;
}

interface MessageBoxProps {
  addMembers: boolean;
  chatId: any;
  chatName: any;
  chatData: any;
}

const MessageBox: React.FC<MessageBoxProps> = ({
  addMembers = false,
  chatId,
  chatName,
  chatData,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const socketRef = useRef<Socket | null>(null);
  const chatBodyRef = useRef<HTMLDivElement | null>(null);
  const searchParams = useSearchParams();
  const prevMessagesRef = useRef<string[]>([]);


  const id = searchParams.get("id");
  const name = searchParams.get("name");
  const isGroup = searchParams.get('isGroup')
  console.log("chat data", chatData)

  const user = useSelector((state: any) => state.user.user);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    setMessages([]);
    // if (!chatData || !user?._id || !id) return;
    console.log("chat data : ",chatData)


    socketRef.current = io(SOCKET_URL, {
      transports: ["websocket"],
      withCredentials: true,
    });

    const socket = socketRef.current;
    const emitObject = {
      senderId: user._id,
      receiverId: chatData?.senderId._id === user?._id ? chatData?.receiverId._id : chatData?.senderId._id || id
    }
    const groupObject = {
      groupId: chatData?.id || id
    }

    console.log(chatData ? 'is group ' : chatData?.senderId._id === user?._id ? chatData?.receiverId._id : chatData?.senderId._id || id)

    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
    });

    const fetchChats = () => {
      // socket.emit("get-chats", (chatData?.isGroup) ? groupObject : emitObject);
      socket.emit('get-chats', chatData ? chatData?.isGroup ? groupObject : emitObject : isGroup === 'true' ? groupObject : emitObject)
    };

    fetchChats();
    const interval = setInterval(fetchChats, 500);


    socket.on("response", (chatHistory: any) => {
      if (chatHistory?.data?.data?.length) {
        const formattedMessages: Message[] = chatHistory.data.data.map(
          (msg: RawMessage) => ({
            type: typeof msg.senderId === "string"
              ? msg.senderId === user._id ? "sent" : "received"
              : msg.senderId._id === user._id ? "sent" : "received",
            text: msg.message,
            time: new Date(msg.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            name: chatData
              ? chatData?.isGroup
                ? (msg.senderId as ChatUser).fullName
                : ""
              : isGroup === 'true'
                ? (msg.senderId as ChatUser).fullName
                : "",
          })
        );

        const newTexts = formattedMessages.map((m) => m.text);
        const prevTexts = prevMessagesRef.current;

        // Compare text arrays
        const isSame =
          newTexts.length === prevTexts.length &&
          newTexts.every((text, i) => text === prevTexts[i]);

        if (!isSame) {
          setMessages(formattedMessages);
          prevMessagesRef.current = newTexts;
        }
      }
    });

    socket.on("new-chat", (msg: RawMessage) => {
      const isSender = typeof msg.senderId === "string"
        ? msg.senderId === user._id
        : msg.senderId._id === user._id;

      const newMsg: Message = {
        type: isSender ? "sent" : "received",
        text: msg.message,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      // setMessages((prev) => [...prev, newMsg]);
    });

    socket.on("connect_error", (err) => {
      console.error("Socket connection error:", err);
    });

    return () => {
      clearInterval(interval);
      socket.disconnect();
    };
  }, [chatData, user]);

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  const handleSend = () => {
    if (message.trim() && socketRef.current) {
      const payload = 
        chatData ?
        (chatData?.isGroup)
        ? {
          senderId: user._id,
          groupId: chatData?.id || id,
          message,
        }
        : {
          senderId: user._id,
          receiverId: chatData?.receiverId?._id || id,
          message,
        }
        : isGroup === "true"
        ? {
          senderId: user._id,
          groupId: chatData?.id || id,
          message,
        }
        : {
          senderId: user._id,
          receiverId: chatData?.receiverId?._id || id,
          message,
        }
      socketRef.current.emit("new-chat", payload);
      setMessage("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <>
      <div className="chat_box message_box">
        <div className="chat-head d_flexSpacebetween">
          <div className="chat-head-person d_flexBetween">
            <span className="d_flex">
              <div className="chat-head-img">
                <Image src={chatData?.senderId._id === user?._id ? `https://qready-api.deployment-uat.com/${chatData.receiverId.profilePicture}` : images.chat1 ? chatData?.receiverId._id === user?._id ? `https://qready-api.deployment-uat.com/${chatData.senderId.profilePicture}` : images.chat1 : '' } alt="img"  width={100} height={100}/>
              </div>
              <p className="title2">
                {chatData?.senderId._id === user._id ? chatData?.recevierId?.fullName : chatData?.senderId?.fullName || name}
                <small className="desc">Active Now</small>
              </p>
            </span>
            {addMembers && (
              <Button className="cta" onClick={toggleModal}>
                Add Members
              </Button>
            )}
          </div>
        </div>

        <div className="chat-body" ref={chatBodyRef}>
          {messages.map((msg, index) => (
            <div
              key={index}
              className={
                msg.type !== "sent" ? "message-sent" : "message-recieve"
              }
            >
              {/* <small>{msg.name}</small> */}
              <div className="msg-text">
                {/* <p className="para-name">{msg.name}</p> */}
                {
                  msg.type !== 'sent' && (
                    <p className="para-name">{msg.name}</p>

                  )
                }
                <p className="para">{msg.text}</p>
              </div>
              <small className="time-text">{msg.time}</small>
            </div>
          ))}
        </div>

        <div className="chat-footer-sect">
          <Image src={images.emoji} alt="" />

          <input
            type="text"
            id="messageInput"
            placeholder="Enter your message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <button className="send-icons" id="sendButton" onClick={handleSend}>
            <Image src={images.send} alt="" />
          </button>
        </div>
      </div>

      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={true}
        modalBodyClass="create-task-modal"
      >
        <h2 className="heading text-center my-3">Add Members</h2>

        {[1, 2, 3, 4].map((num) => (
          <div key={num} className="members d_flexBetween mb-3">
            <label className="d_flex" htmlFor={`member-checkbox${num}`}>
              <Image src={images[`chat${num}`]} alt="" />
              <p className="title2">Etham Liam</p>
            </label>
            <input type="checkbox" id={`member-checkbox${num}`} />
          </div>
        ))}

        <Button className="cta" onClick={toggleModal}>
          Add
        </Button>
      </GlobalModal>
    </>
  );
};

export default MessageBox;
