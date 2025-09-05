import { useQuery } from "@tanstack/react-query";
import { getUserFriends } from "../lib/api"; // your axios call
import FriendCard from "../components/FriendCard";
import { Loader2 } from "lucide-react";

const FriendsPage = () => {
  const { data: friends, isLoading, isError } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <Loader2 className="animate-spin h-10 w-10 text-primary" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center items-center h-[80vh] text-red-500">
        Failed to load friends. Please try again.
      </div>
    );
  }

  if (!friends || friends.length === 0) {
    return (
      <div className="flex justify-center items-center h-[80vh] text-gray-500">
        You don’t have any friends yet.
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-6">My Friends</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {friends.map((friend) => (
          <FriendCard key={friend._id} friend={friend} />
        ))}
      </div>
    </div>
  );
};

export default FriendsPage;
