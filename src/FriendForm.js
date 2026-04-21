import { useState } from "react";

function FriendForm({
  friends,
  setFriends,

  setIsActive,
}) {
  const [name, setName] = useState("");

  function addFriend(e) {
    e.preventDefault();
    if (name === "") return;
    const exists = friends.some((friend) => friend.name === name);

    if (!exists) {
      const updatedFriends = {
        id: Date.now(),
        name: name,
        balance: 0,
      };

      setFriends((friend) => [...friend, updatedFriends]);
      setIsActive("");
      return;
    }
    alert("The name you entered already exists in the list.");
  }

  function cancelFriend(e) {
    e.preventDefault();
    setIsActive("");
  }
  return (
    <form className="friendForm" onSubmit={addFriend}>
      <div>
        <label>Friend Name </label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="btn-add-cancel">
        <button className="add">Add</button>

        <button onClick={cancelFriend} className="delete">
          Cancel
        </button>
      </div>
    </form>
  );
}

export default FriendForm;
