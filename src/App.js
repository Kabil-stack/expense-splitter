import { useEffect, useState } from "react";
import BillForm from "./BillForm";
import FriendForm from "./FriendForm";
import FriendsList from "./FriendsList";
import Header from "./Header";

const friendsList = [
  {
    id: 1,
    name: "Alice Smith",
    balance: 0,
  },
  {
    id: 2,
    name: "kabil",
    balance: 0,
  },
];

function App() {
  const [friends, setFriends] = useState(()=>{
    const savedItems = localStorage.getItem('friends')
    return savedItems ? JSON.parse(savedItems) :[]
  });

  const [selectedFriend, setSelectedFriend] = useState([]);
  const [isActive, setIsActive] = useState("");
  useEffect(()=>{
    localStorage.setItem('friends',JSON.stringify(friends))
  },[friends])
  return (
    <div>
      <Header />
      <div className="ListForm">
        <FriendsList
          friends={friends}
          setFriends={setFriends}
          setSelectedFriend={setSelectedFriend}
          setIsActive={setIsActive}
        />
        {isActive === "BillForm" && (
          <BillForm
            selectedFriend={selectedFriend}
            friends={friends}
            setFriends={setFriends}
            setIsActive={setIsActive}
          />
        )}
        {isActive === "FriendForm" && (
          <FriendForm
            friends={friends}
            setFriends={setFriends}
            setIsActive={setIsActive}
          />
        )}
      </div>
    </div>
  );
}

export default App;
