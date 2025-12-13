import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import useAuthUser from "../hooks/useAuthUser";
import { useQuery } from "@tanstack/react-query";
import { getStreamToken, getUserFriends } from "../lib/api";
import 'stream-chat-react/dist/css/v2/index.css';

import {
  Channel,
  ChannelHeader,
  Chat,
  MessageInput,
  MessageList,
  Thread,
  Window,
} from "stream-chat-react";
import { StreamChat } from "stream-chat";
import toast from "react-hot-toast";

import ChatLoader from "../components/ChatLoader";
import CallButton from "../components/CallButton";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const ChatPage = () => {
  const { id: targetUserId } = useParams();
  const navigate = useNavigate();

  const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(true);

  const { authUser } = useAuthUser();

  // Get stream token
  const { data: tokenData } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser,
  });

  // Get friends list
  const { data: friends = [] } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
    enabled: !!authUser,
  });

  useEffect(() => {
    const initChat = async () => {
      if (!tokenData?.token || !authUser || !targetUserId) return;

      try {
        const client = StreamChat.getInstance(STREAM_API_KEY);

        await client.connectUser(
          {
            id: authUser._id,
            name: authUser.fullName,
            image: authUser.profilePic,
          },
          tokenData.token
        );

        const channelId = [authUser._id, targetUserId].sort().join("-");
        const currChannel = client.channel("messaging", channelId, {
          members: [authUser._id, targetUserId],
        });

        await currChannel.watch();

        setChatClient(client);
        setChannel(currChannel);
      } catch (error) {
        console.error("Error initializing chat:", error);
        toast.error("Could not connect to chat. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    initChat();
  }, [tokenData, authUser, targetUserId]);

  const handleVideoCall = () => {
    if (channel) {
      const callUrl = `${window.location.origin}/call/${channel.id}`;
      channel.sendMessage({
        text: `I've started a video call. Join me here: ${callUrl}`,
      });
      toast.success("Video call link sent successfully!");
    }
  };

  if (loading && targetUserId) return <ChatLoader />;

  return (
    <div className="h-[calc(100vh-4rem)] flex">
      {/* Friends Sidebar */}
      <aside className="hidden lg:flex w-1/3 border-r border-base-300 bg-base-200 overflow-y-auto flex-col h-full">
        <div className="flex items-center justify-between p-4 border-b border-base-300">
          <h2 className="font-bold text-lg">Chats</h2>
          {/* Back to Home Button */}
          <button
            onClick={() => navigate("/")}
            className="px-3 py-1 text-sm bg-primary text-white rounded-md hover:bg-primary/80 transition"
          >
            Home
          </button>
        </div>

        <ul className="flex-1">
          {friends.map((friend) => (
            <li
              key={friend._id}
              className={`flex items-center gap-3 p-3 cursor-pointer hover:bg-base-300 ${targetUserId === friend._id ? "bg-base-300" : ""
                }`}
              onClick={() => navigate(`/chat/${friend._id}`)}
            >
              <div className="avatar">
                <div className="w-10 rounded-full">
                  <img src={friend.profilePic} alt={friend.fullName} />
                </div>
              </div>
              <span className="font-medium">{friend.fullName}</span>
            </li>
          ))}
        </ul>
      </aside>

      {/* Chat Window */}
      <main className="flex-1 bg-base-100">
        {targetUserId && chatClient && channel ? (
          <Chat client={chatClient} theme="messaging light">
            <Channel channel={channel}>
              <Window>
                <div className="relative border-b border-base-300">
                  <ChannelHeader />
                  <CallButton handleVideoCall={handleVideoCall} />
                </div>
                <MessageList className="bg-base-100" />
                <MessageInput focus className="border-t border-base-300" />
              </Window>
              <Thread />
            </Channel>
          </Chat>
        ) : (
          <div className="h-full flex items-center justify-center text-base-content/60">
            👈 Select a friend to start chatting
          </div>
        )}
      </main>
    </div>
  );
};

export default ChatPage;


