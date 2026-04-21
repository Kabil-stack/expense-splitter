import { useState } from "react";

function BillForm({ selectedFriend, setFriends, friends, setIsActive }) {
  const [billValue, setBillValue] = useState(0);
  const [yourExpense, setYourExpense] = useState(0);
  const friendExpense = yourExpense ? billValue - yourExpense : 0;
  const [whoPays, setWhoPays] = useState("you");
  console.log(friends);
  function splitBill(e) {
    e.preventDefault();
    if (billValue === 0 || yourExpense === 0) {
      return alert("Please enter the values.");
    }
    if (whoPays === "you") {
      const newBalance = billValue - yourExpense;
      const updatedFriends = friends.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + -newBalance }
          : friend,
      );
      setFriends(updatedFriends);
      setIsActive("");
    } else {
      const newBalance = billValue - friendExpense;
      const updatedFriends = friends.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + newBalance }
          : friend,
      );
      setFriends(updatedFriends);
      setIsActive("");
    }
  }
  function cancelForm(e) {
    e.preventDefault();
    setIsActive("");
  }
  return (
    <form className="billForm" onSubmit={splitBill}>
      <h2>Split a bill with {selectedFriend.name}</h2>
      <div>
        <label>Bill value </label>

        <input
          placeholder="Enter value"
          value={billValue === 0 ? "" : billValue}
          onChange={(e) => setBillValue(e.target.value)}
        />
      </div>

      <div>
        <label>Your expense </label>
        <input
          placeholder="Enter value"
          value={yourExpense === 0 ? "" : yourExpense}
          onChange={(e) => setYourExpense(e.target.value)}
        />
      </div>

      <div>
        <label>{selectedFriend.name}'s expense </label>
        <input
          placeholder="Enter value"
          value={friendExpense === 0 ? "" : friendExpense}
          disabled
        />
      </div>

      <div>
        <label>Who's paying </label>
        <select value={whoPays} onChange={(e) => setWhoPays(e.target.value)}>
          <option value="you">You</option>
          <option value={selectedFriend.name}>{selectedFriend.name}</option>
        </select>
      </div>
      <div className="btns">
        <button className="add">split bill</button>
        <button onClick={cancelForm} className="delete">
          Cancel
        </button>
      </div>
    </form>
  );
}

export default BillForm;
