
import { useContext, useEffect, useState } from "react";
import "./modal.css"

function Modal({ selectedUser, setSelectedUser, changeOfUser }) {

  const [getName, setGetName] = useState(selectedUser.name)
  const [getEmail, setGetEmail] = useState(selectedUser.email)

  useEffect(() => {

    function holdKey(e) {
      if (e.key === "Escape") {
        setSelectedUser(null)
      }
    }

    document.addEventListener("keydown", holdKey)

    return () => {
      document.removeEventListener("keydown", holdKey )
    }
  }, [selectedUser])

  function closeModal(e) {
    if (e.target === e.currentTarget) {
      setSelectedUser(null)
    }

    if (e.target.className === "apply") {
      alert("Меняем данные ")
      setSelectedUser(null)
    }
  }

  return (
    <div className="bg" onClick={(e) => closeModal(e)}>
      <div className="modal">
        <button className="closeModal" name="closeModal" onClick={() => setSelectedUser(null)}><i className="fa fa-window-close fa-2x" aria-hidden="true"></i></button>
        <div className="selectionOfChanges">
          <div className="name">
            <label htmlFor="name">Изменить имя</label>
            <input type="text" id="name"
              value={getName}
              onChange={(e) => { setGetName(e.target.value) }} />
          </div>
          <div className="email">
            <label htmlFor="email">Изменить email</label>
            <input type="email" id="email"
              value={getEmail}
              onChange={(e) => { setGetEmail(e.target.value) }} />
          </div>
        </div>
        <button className="apply" onClick={() => changeOfUser({
          id: selectedUser.id,
          name: getName,
          email: getEmail
        })}>Применить</button>
      </div>
    </div>
  )
}

export default Modal;