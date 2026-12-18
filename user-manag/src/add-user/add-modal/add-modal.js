import { useState, useEffect } from "react"


function AddModal({ createUser, isOpen, setIsOpen }) {
  const [getName, setGetName] = useState("")
  const [getEmail, setGetEmail] = useState("")

  useEffect(() => {

    function holdKey(e) {
      if (e.key === "Escape") {
        setIsOpen(false)
      }
    }

    document.addEventListener("keydown", holdKey)

    return () => {
      document.removeEventListener("keydown", holdKey)
    }
  }, [isOpen])

  function closeModal(e) {
    if (e.target === e.currentTarget) {
      setIsOpen(false)
    }

    if (e.target.className === "add") {
      alert("Добавляем пользователя ")
      setIsOpen(false)
    }
  }

  return (
    <div className="bg" onClick={(e) => closeModal(e)}>
      <div className="modal">
        <button className="closeModal" onClick={() => setIsOpen(false)}>
          <i className="fa fa-window-close fa-2x" aria-hidden="true"></i>
        </button>
        <form className="addForm">
          <div className="divForm">
            <div className="name">
              <label htmlFor="name">Введите имя</label>
              <input type="text" id="name"
                placeholder="Тони Сопрано"
                value={getName}
                onChange={(e) => { setGetName(e.target.value) }} />
            </div>
            <div className="email">
              <label htmlFor="email">Добавить email</label>
              <input type="email" id="email"
                placeholder="qwerty@mail.ru"
                value={getEmail}
                onChange={(e) => { setGetEmail(e.target.value) }} />
            </div>
          </div>
        </form>
        <button className="add" onClick={() => createUser({
          name: getName.trim().length === 0 ? "Добавим позже" : getName,
          email: getEmail.trim().length === 0 ? "Добавим позже" : getEmail
        })}>Добавить</button>
      </div>
    </div >
  )

}

export default AddModal