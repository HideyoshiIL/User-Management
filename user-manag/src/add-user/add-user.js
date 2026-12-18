import { useState } from "react"
import AddModal from "./add-modal/add-modal"

import "./add-user.css"


function AddUser({ createUser }) {
  const [isOpen, setIsOpen] = useState(false)


  return (
    <>
      <i className="fa fa-plus-square-o fa-2x" aria-hidden="true"
        title='Добавить пользователя'
        onClick={() => setIsOpen(true)}></i>
       {isOpen && <AddModal createUser={createUser} isOpen={isOpen} setIsOpen={setIsOpen}/>}
    </>
  )
}

export default AddUser