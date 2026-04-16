import FriendCard from "../ui/FriendCard";

const FriendsSection = ({ friends }) => {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Your Friends</h2>
          <p className="text-gray-500 text-sm mt-1">
            Stay on top of your relationships by tracking when you last connected.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {friends.map((friend) => (
          <FriendCard key={friend.id} friend={friend} />
        ))}
      </div>
    </section>
  );
};

export default FriendsSection;
