import { GoSearch } from "react-icons/go";
// eslint-disable-next-line no-unused-vars
import { useState } from "react";
import Radio from "./Radio";
import RadioProvider from "../contexts/RadioProvider";
import Message from "./Message";

export default function ChatBox() {
  const [chat, setChat] = useState("");
  return (
    <div className="bg-white p-4 rounded-xl shadow-lg">
      <div className="flex justify-center text-3xl p-4 font-bold">Chat</div>
      <div>
        <div className="relative">
          <button
            type="button"
            className="absolute inset-y-0 right-2 flex items-center hover:text-blue-600 p-5 hover:scale-105 tap:scale-95"
          >
            <GoSearch className="w-5 h-5" />
          </button>
          <input
            type="text"
            name="search"
            placeholder="Search..."
            className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex justify-between items-center mt-4">
          <RadioProvider value={chat} onChange={(e) => setChat(e.target.value)}>
            <div className="flex gap-4 justify-center flex-row">
              <Radio value="All chats">
                <Plan title="All Chats" />
              </Radio>
              <Radio value="Group">
                <Plan title="Group" />
              </Radio>
            </div>
          </RadioProvider>
        </div>

        <Message
          avatar="https://i.pravatar.cc/100?img=5"
          message="Đoạn chat mới nhất"
          name="Người dùng chat"
        />
        <Message
          avatar="https://i.pravatar.cc/100?img=5"
          message="Đoạn chat mới nhất"
          name="Người dùng chat"
        />
        <Message
          avatar="https://i.pravatar.cc/100?img=5"
          message="Đoạn chat mới nhất"
          name="Người dùng chat"
        />
        <Message
          avatar="https://i.pravatar.cc/100?img=5"
          message="Đoạn chat mới nhất"
          name="Người dùng chat"
        />
      </div>
    </div>
  );
}

function Plan({ title }) {
  return (
    <div className="flex gap-4 items-center">
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
    </div>
  );
}
