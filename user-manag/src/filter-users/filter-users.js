import Modal from "./modal/modal"
import "./filter-users.css"
import { useState } from "react"

function FilterUsers({ users, searchQuery }) {

  const [userId, setUserId] = useState(null)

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
            <button onClick={() => setUserId(user.id)}><i className="fa fa-pencil" aria-hidden="true"></i></button>
            <button onClick={() => setUserId(user.id)}><i className="fa fa-trash-o" aria-hidden="true"></i></button>
          </div>
        </div>
      )
    })

  return (
    <>
      <div className='allUsers'>
        {usersInSeatch}
      </div>
      {userId !== null && <Modal id={userId} />}
    </>
  )
}

export default FilterUsers