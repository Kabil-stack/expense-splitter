import Friend from "./Friend";

function FriendsList({ friends, setFriends, setSelectedFriend, setIsActive }) {
  if (friends.length === 0)
    return (
      <div className="empty">
        <p>Add Someone...</p>
        <button onClick={() => setIsActive("FriendForm")} className="btn-add">
          Add friend
        </button>
      </div>
    );
  return (
    <div className="friendList">
      <ul>
        {friends.map((friend) => (
          <Friend
            friend={friend}
            key={friend.id}
            setSelectedFriend={setSelectedFriend}
            setIsActive={setIsActive}
            friends={friends}
            setFriends={setFriends}
          />
        ))}
      </ul>
      <button onClick={() => setIsActive("FriendForm")} className="btn-add add">
        Add friend
      </button>
    </div>
  );
}

export default FriendsList;
