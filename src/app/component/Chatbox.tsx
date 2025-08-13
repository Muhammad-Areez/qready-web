import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { apiHelper } from "../../../services";

interface Chat {
  id: string;
  img: string;
  title: string;
  date: string;
  description: string;
}

interface Group {
  id: string;
  title: string;
  desc: string;
  date: string;
  image: string;
  navigateTo: string;
}

interface ChatboxProps {
  isGroupScreen: boolean;
  viewType: string;
  navigateTo?: string;
  onChatSelect?: (chat: Chat | (Group & { isGroup: boolean })) => void;
}

const Chatbox: React.FC<ChatboxProps> = ({
  isGroupScreen,
  viewType,
  navigateTo,
  onChatSelect,
}) => {
  const [chatList, setChatList] = useState<Chat[]>([]);
  const [groupList, setGroupList] = useState<Group[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const router = useRouter();

  const fetchEmployees = async (page: number) => {
    if (isLoading || page > totalPages) return;
    setIsLoading(true);

    try {
      const { response, error } = await apiHelper("GET", `employees?page=${page}`, {}, null);
      if (response) {
        const { results, totalPages: apiTotalPages } = response.data.data;
        const formatted: Chat[] = results.map((emp: any) => ({
          id: emp._id,
          img: emp.profilePicture ? `https://qready-api.deployment-uat.com/${emp?.profilePicture}` : "/assets/images/chat1.png",
          title: emp.fullName,
          date: new Date(emp.dateOfJoining).toLocaleDateString(),
          description: emp.jobTitle || "Employee",
        }));
        setChatList((prev) => [...prev, ...formatted]);
        setTotalPages(apiTotalPages || 1);
        setCurrentPage(page);
      } else {
        console.error("❌ API Error:", error);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees(1);
  }, []);

  const handleClick = (chat: Chat | Group, isGroup = false) => {
    setSelectedId(chat.id);

    // if (onChatSelect) {
    //   onChatSelect({ ...chat, isGroup });
    // }

    if (navigateTo) {
      router.push(`${navigateTo}?id=${chat.id}&name=${chat.title}&isGroup=false`);
    }
  };

  const filteredChats = chatList.filter((chat) =>
    chat.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const nearBottom = target.scrollHeight - target.scrollTop <= target.clientHeight + 50;

    if (nearBottom && currentPage < totalPages && !isLoading) {
      fetchEmployees(currentPage + 1);
    }
  };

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

        <p className="title2 my-3">Chats</p>

        <div
          className="chatListContainer"
          style={{ maxHeight: "420px", overflowY: "auto" }}
          onScroll={handleScroll}
        >
          {filteredChats.map((chat, index) => (
            <div
              key={chat.id}
              onClick={() => handleClick(chat, false)}
              className={`chat ${selectedId === chat.id ? "selected" : ""} ${
                index === filteredChats.length - 1 ? "last" : ""
              }`}
            >
              <div className="chat-img">
                <img src={chat.img} alt="Chat Image" crossOrigin="anonymous" />
              </div>
              <div className="userdesc">
                <span className="d_flexBetween">
                  <p className="title2">{chat.title}</p>
                  <p className="chatDate">{chat.date}</p>
                </span>
                <p className="para">{chat.description}</p>
              </div>
            </div>
          ))}

          {isLoading && <p className="para text-center mt-2">Loading more...</p>}
        </div>
      </div>
    </div>
  );
};

export default Chatbox;
