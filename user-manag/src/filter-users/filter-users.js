import Modal from "./modal/modal"
import "./filter-users.css"
import { useState } from "react"

function FilterUsers({ users, searchQuery, changeOfUser, deleteUser }) {

  const [selectedUser, setSelectedUser] = useState(null)


  const usersInSeatch = users
    .filter(user => {
      if (user.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.trim().toLowerCase())) {
        return user
      }
    })
    .map(user => {
      return (
        <div className='user' key={user.id}>
          <div className='userInfo'>
            <div className='userName'>{user.name}</div>
            <i className="fa fa-user-circle-o fa-4x" aria-hidden="true"></i>
            <div className='userEmail'>{user.email}</div>
          </div>
          <div className='userBtns'>
            <button onClick={() => setSelectedUser(user)}><i className="fa fa-pencil fa-2x" aria-hidden="true"></i></button>
            <button onClick={() => deleteUser(user.id)}><i className="fa fa-trash-o fa-2x" aria-hidden="true"></i></button>
          </div>
        </div >
      )
    })

  return (
    <>
      <div className='allUsers'>
        {usersInSeatch}
        {usersInSeatch.length === 0 && <div className="zeroUser">Такого пользователя нет</div>}
      </div>
      {selectedUser !== null && <Modal selectedUser={selectedUser} setSelectedUser={setSelectedUser} changeOfUser={changeOfUser} />}
    </>
  )
}

export default FilterUsers