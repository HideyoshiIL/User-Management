
import {useEffect, useState } from "react";
import "./modal.css"

function Modal({ selectedUser, setSelectedUser, changeOfUser }) {

  const [getName, setGetName] = useState(selectedUser.name)
  const [getEmail, setGetEmail] = useState(selectedUser.email)
  const [isSubmit, setIsSubmit] = useState(false)
  const [errorSub, setErrorSub] = useState(null)

  async function subPatch(e) {
    try {
      e.preventDefault()
      setErrorSub(null)

      if (getName.trim().length === 0) {
        throw new Error("Введите имя пользователя")
      } else if (getEmail.trim().length === 0) {
        throw new Error("Введите email пользователя")
      }

      setIsSubmit(true)

      await changeOfUser({
        id: selectedUser.id,
        name: getName.trim(),
        email: getEmail.trim()
      })


      setSelectedUser(null)

    } catch (error) {
      setErrorSub(error.message)
    } finally {
      setIsSubmit(false)
    }
  }

  useEffect(() => {

    function holdKey(e) {
      if (e.key === "Escape") {
        setSelectedUser(null)
      }
    }

    document.addEventListener("keydown", holdKey)

    return () => {
      document.removeEventListener("keydown", holdKey)
    }
  }, [selectedUser])

  function closeModal(e) {
    if (e.target === e.currentTarget) {
      setSelectedUser(null)
    }
  }

  return (
    <div className="bg" onClick={(e) => closeModal(e)}>
      <div className="modal">
        {errorSub !== null && <div className="errorSub">{errorSub}</div>}
        {isSubmit && <div className="isSubmit"><i className="fa fa-circle-o-notch fa-spin fa-1x fa-fw"></i>Обновляем пользователя</div>}
        <button className="closeModal" name="closeModal"
          onClick={() => setSelectedUser(null)}>
          <i className="fa fa-window-close fa-2x" aria-hidden="true"></i>
        </button>

        <form onSubmit={(e) => subPatch(e)}>

          <div className="selectionOfChanges">
            <div className="name">
              <label htmlFor="name">Изменить имя</label>
              <input type="text" id="name"
                required
                value={getName}
                onChange={(e) => { setGetName(e.target.value) }} />
            </div>

            <div className="email">
              <label htmlFor="email">Изменить email</label>
              <input type="email" id="email"
                required
                value={getEmail}
                onChange={(e) => { setGetEmail(e.target.value) }} />
            </div>
            <button className="apply" type="submit" disabled={isSubmit}>Применить</button>
          </div>
        </form>


      </div>
    </div>
  )
}

export default Modal;