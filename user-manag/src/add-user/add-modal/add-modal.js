import { useState, useEffect } from "react"
import "./add-modal.css"

function AddModal({ createUser, isOpen, setIsOpen }) {
  const [getName, setGetName] = useState("")
  const [getEmail, setGetEmail] = useState("")
  const [formError, setFormError] = useState(null)
  const [isSub, setIsSub] = useState(false)

  async function formSub(e) {
    try {
      e.preventDefault()
      setFormError(null)

      if (getName.trim().length === 0) {
        throw new Error("Введите имя пользователя")
      } else if (getEmail.trim().length === 0) {
        throw new Error("Введите email пользователя")
      }

      setIsSub(true)

      await createUser({
        name: getName.trim(),
        email: getEmail.trim()
      })



      setIsOpen(false)
    } catch (error) {
      setFormError(error.message)

    } finally {

      setIsSub(false)
    }
  }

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
  }

  return (
    <div className="addBG" onClick={(e) => closeModal(e)}>
      <div className="addModal">
        {formError !== null && <div className="errorForm">{formError}</div>}
        {isSub && <div className="subForm"><i className="fa fa-circle-o-notch fa-spin fa-1x fa-fw"></i>Создаём пользователя</div>}
        <button className="closeAddModal" onClick={() => setIsOpen(false)}>
          <i className="fa fa-window-close fa-2x" aria-hidden="true"></i>
        </button>

        <form className="addForm" onSubmit={(e) => formSub(e)}>

          <div className="divForm">
            <div className="name">
              <label htmlFor="name">Введите имя</label>
              <input type="text" id="name"
                required
                placeholder="Тони Сопрано"
                value={getName}
                onChange={(e) => { setGetName(e.target.value) }} />
            </div>

            <div className="email">
              <label htmlFor="email">Добавить email </label>
              <input type="email" id="email"
              className="emailAdd"
                required
                placeholder="qwerty@mail.ru"
                value={getEmail}
                onChange={(e) => { setGetEmail(e.target.value) }} />
            </div>

          </div>

          <button className="add" type="submit" disabled={isSub}>Добавить</button>

        </form>

      </div>
    </div >
  )

}

export default AddModal