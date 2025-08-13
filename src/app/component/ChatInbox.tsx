// import React, { useEffect, useState } from "react";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { apiHelper } from "../../../services";
// import { toast } from "react-toastify";

// interface Chat {
//   id: string;
//   img: string;
//   title: string;
//   date: string;
//   description: string;
// }

// interface Group {
//   id: string;
//   title: string;
//   desc: string;
//   date: string;
//   image: string;
//   navigateTo: string;
// }

// interface ChatboxProps {
//   isGroupScreen: boolean;
//   viewType: string;
//   navigateTo?: string;
//   onChatSelect?: (chat: Chat | Group & { isGroup: boolean }) => void;
// }

// const ChatInbox: React.FC<ChatboxProps> = ({
//   isGroupScreen,
//   viewType,
//   navigateTo,
//   onChatSelect,
// }) => {
//   const [chatList, setChatList] = useState<Chat[]>([]);
//   const [groupList, setGroupList] = useState<Group[]>([]);
//   const [searchTerm, setSearchTerm] = useState<string>("");
//   const [selectedId, setSelectedId] = useState<string | null>(null);

//   const router = useRouter();

//   const getInbox = async () => {
//     const {response, error} = await apiHelper('GET', "chats/inbox", {}, null)
//     if(response){
//         console.log(response.data)
//         const inboxData = response.data.data;

//         const groups = inboxData.filter((item:any) => item.isGroupMessage === true);
//         const chats = inboxData.filter((item:any) => item.isGroupMessage === false);
//         console.log(groups,chats)
//         setGroupList(groups);
//         setChatList(chats);

//     }else{
//         toast.error(error)
//     }
//   }

//   useEffect(() => {
//     getInbox();
  
//     const interval = setInterval(() => {
//       getInbox();
//     }, 1000); 
  
//     return () => clearInterval(interval);
//   }, []);


//   const handleClick = (chat: Chat | Group, isGroup = false) => {
//     setSelectedId(chat.receiver._id);

//     if (onChatSelect) {
//       onChatSelect({ ...chat, isGroup });
//     }
//     // if (navigateTo) {
//     //   router.push(`${navigateTo}?id=${chat.id}&name=${encodeURIComponent(chat.title)}`);
//     // }
//   };

//   const filteredChats = chatList.filter((chat) =>
//     chat.receiver.fullName.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const filteredGroups = groupList.filter((group) =>
//     group.receiver.fullName.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="chatWrapper">
//       <div className="chat_box">
//         <p className="title2 mb-2">Start Conversation</p>

//         <div className="searchField">
//           <input
//             type="search"
//             placeholder="Search here...!"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//           <Image
//             src="/assets/images/search-icon.png"
//             alt="search icon"
//             width={20}
//             height={20}
//           />
//         </div>

//         {isGroupScreen && viewType === "detailed" && (
//           <div className="groups">
//             <p className="title2 my-3">Groups</p>
//             {filteredGroups.map((group, index) => (
//               <div
//                 key={group.id}
//                 className={`chat ${selectedId === group.id ? "selected" : ""}`}
//                 onClick={() => handleClick(group, true)}
//               >
//                 <div className={`chat-img groupImg `}>
//                   <img src={group.image ? group.image : '/assets/images/groupChat1.png'} alt="Group Icon" />
//                 </div>
//                 <div className="userdesc">
//                   <span className="d_flexBetween">
//                     <p className="title2">{group.title}</p>
//                     <p className="chatDate">{group.date}</p>
//                   </span>
//                   <p className="para">{group.desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         <p className="title2 my-3">Chats</p>
//         {filteredChats.map((chat, index) => (
//           <div
//             key={chat._id}
//             onClick={() => handleClick(chat, false)}
//             className={`chat ${selectedId === chat.receiver._id ? "selected" : ""} ${
//               index === filteredChats.length - 1 ? "last" : ""
//             }`}
//           >
//             <div className="chat-img">
//               <img src={chat?.recevier?.img ? chat.recevier.img : '/assets/images/chat1.png'} alt="Chat Image" />
//             </div>
//             <div className="userdesc">
//               <span className="d_flexBetween">
//                 <p className="title2">{chat.receiver.fullName}</p>
//                 <p className="chatDate">{new Date(chat.createdAt).toLocaleDateString()}</p>
//               </span>
//               <p className="para">{chat.message}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ChatInbox;

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { apiHelper } from "../../../services";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

interface Chat {
  id: string;
  img: string;
  title: string;
  date: string;
  description: string;
  sender: { _id: string; fullName: string; img: string };
  receiver: { _id: string; fullName: string; img: string };
  message: string;
  createdAt: string;
}

interface Group {
  id: string;
  title: string;
  desc: string;
  date: string;
  image: string;
  members: string[];
  navigateTo: string;
}

interface ChatboxProps {
  isGroupScreen: boolean;
  viewType: string;
  navigateTo?: string;
  onChatSelect?: (chat: Chat | Group & { isGroup: boolean }) => void;
}

const ChatInbox: React.FC<ChatboxProps> = ({
  isGroupScreen,
  viewType,
  navigateTo,
  onChatSelect,
}) => {
  const [chatList, setChatList] = useState<Chat[]>([]);
  const [groupList, setGroupList] = useState<Group[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const router = useRouter();
  const {user} = useSelector((state:any)=>state.user)
  const currentUserId = user._id; 

  const getInbox = async () => {
    const { response, error } = await apiHelper("GET", "chats/inbox", {}, null);
    if (response) {
      console.log(response.data);
      const inboxData = response.data.data;

      const groups = inboxData.filter((item: any) => item.isGroupMessage === true);
      const chats = inboxData.filter((item: any) => item.isGroupMessage === false);
      console.log(groups, chats);

      setGroupList(groups);
      setChatList(chats);
    } else {
      toast.error(error);
    }
  };

  useEffect(() => {
    getInbox();

    const interval = setInterval(() => {
      getInbox();
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Handle click on chat or group
  const handleClick = (chat: Chat | Group, isGroup = false) => {
    if (isGroup) {
      setSelectedId(chat._id);
      if (onChatSelect) {
        onChatSelect({ ...chat, isGroup });
      }
    } else {
      if (chat.receiverId._id === currentUserId || chat.senderId._id === currentUserId) {
        setSelectedId(chat.senderId._id === currentUserId ?  chat.receiverId._id : chat.senderId._id);
        if (onChatSelect) {
          onChatSelect({ ...chat, isGroup });
        }
        // Navigate to the chat page (if needed)
        // if (navigateTo) {
        //   router.push(`${navigateTo}?id=${chat.id}&name=${encodeURIComponent(chat.title)}`);
        // }
      }
    }
  };

  // Filter chats based on search term and current user
  const filteredChats = chatList.filter((chat) => {
    const isSender = chat.senderId._id === currentUserId;
    const isReceiver = chat.receiverId._id === currentUserId;
    return (isSender || isReceiver) && chat.receiverId.fullName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  // Filter groups based on search term and current user being a member
  const filteredGroups = groupList.filter((group) => {
    const isUserInGroup = group.members.includes(currentUserId); // Assuming group has a 'members' array
    return isUserInGroup && group.title.toLowerCase().includes(searchTerm.toLowerCase());
  });

  console.log(filteredChats)

  return (
    <div className="chatWrapper">
      <div className="chat_box">
        <p className="title2 mb-2">Start Conversation</p>

        <div className="searchField">
          <input
            type="search"
            placeholder="Search here...!"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Image
            src="/assets/images/search-icon.png"
            alt="search icon"
            width={20}
            height={20}
          />
        </div>

        {isGroupScreen && viewType === "detailed" && (
          <div className="groups">
            <p className="title2 my-3">Groups</p>
            {filteredGroups.map((group) => (
              <div
                key={group.id}
                className={`chat ${selectedId === group.id ? "selected" : ""}`}
                onClick={() => handleClick(group, true)}
              >
                <div className="chat-img groupImg">
                  <img src={group.image ? group.image : '/assets/images/groupChat1.png'} alt="Group Icon" />
                </div>
                <div className="userdesc">
                  <span className="d_flexBetween">
                    <p className="title2">{group.title}</p>
                    <p className="chatDate">{group.date}</p>
                  </span>
                  <p className="para">{group.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="title2 my-3">Chats</p>
        {filteredChats.map((chat, index) => (
          <div
            key={chat.id}
            onClick={() => handleClick(chat, false)}
            className={`chat ${(selectedId === chat.receiverId._id || selectedId === chat.senderId._id) ? "selected" : ""} ${index === filteredChats.length - 1 ? "last" : ""}`}
          >
            <div className="chat-img">
              <img
                // src={chat.receiverId.img ? chat.receiverId.img : '/assets/images/chat1.png'}
                src={chat.senderId._id === currentUserId ? chat.receiverId?.profilePicture ? `https://qready-api.deployment-uat.com/${chat.receiverId?.profilePicture}` : '/assets/images/chat1.png' :  chat.senderId?.profilePicture ? `https://qready-api.deployment-uat.com/${chat.senderId?.profilePicture}` : '/assets/images/chat1.png' }
                alt="Chat Image"
                crossOrigin="anonymous"
              />
            </div>
            <div className="userdesc">
              <span className="d_flexBetween">
                <p className="title2">{chat.senderId._id === currentUserId ? chat.receiverId.fullName : chat.senderId.fullName}</p>
                <p className="chatDate">{new Date(chat.createdAt).toLocaleDateString()}</p>
              </span>
              <p className="para">{chat.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatInbox;
