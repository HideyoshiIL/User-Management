
import "./filter-users.css"

function FilterUsers({ users }) {
  const usersInSeatch = users.map(user => {
    return (
      <div className='user' key={user.id}>
        <div className='userInfo'>
          <div className='userName'>{user.name}</div>
          <i className="fa fa-user-circle-o fa-4x" aria-hidden="true"></i>
          <div className='userEmail'>{user.email}</div>
        </div>
        <div className='userBtns'>
          <button><i className="fa fa-pencil" aria-hidden="true"></i></button>
          <button><i className="fa fa-trash-o" aria-hidden="true"></i></button>
        </div>
      </div>
    )
  })

  return (
    <div className='allUsers'>
      {usersInSeatch}
    </div>

  )
}

export default FilterUsers