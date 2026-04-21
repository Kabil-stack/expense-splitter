function Friend({
  friend,
  setSelectedFriend,
  setIsActive,
  setFriends,
  friends,
}) {
  function handleOpen() {
    setIsActive("BillForm");
    setSelectedFriend(friend);
  }
  function handleDelete() {
    const updatedFriend = friends.filter((fri) => fri.id !== friend.id);
    setFriends(updatedFriend);
    setIsActive("");
  }
  return (
    <li>
      <div className="friend">
        <div className="friend-info">
          <h2>{friend.name}</h2>
          <span>
            {friend.balance === 0 && `you and ${friend.name} are even`}
          </span>
          <span>
            {friend.balance > 0 &&
              `you owe ${friend.name} ₹${Math.abs(friend.balance)}`}
          </span>
          <span>
            {friend.balance < 0 &&
              ` ${friend.name} owes you ₹${Math.abs(friend.balance)}`}
          </span>
        </div>
        <button onClick={handleOpen} className="add">
          Calculate
        </button>
        <button onClick={handleDelete} className="delete">
          Delete
        </button>
      </div>
    </li>
  );
}

export default Friend;
