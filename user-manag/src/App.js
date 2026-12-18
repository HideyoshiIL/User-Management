
import { useEffect, useState } from 'react';
import FilterUsers from './filter-users/filter-users';
import AddUser from './add-user/add-user';

import './App.css';
import './font-awesome.min.css'


function App() {
  const [users, setUsers] = useState([])
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorSearch, setErrorSearch] = useState(false)


  async function getUsers() {
    try {
      setErrorSearch(false)
      setLoading(true)
      const resolve = await fetch("https://jsonplaceholder.typicode.com/users");

      if (!resolve.ok) {
        throw new Error("Что-то пошло не так!");
      }

      const result = await resolve.json();
      setUsers(result)
    } catch (error) {
      console.log(error.message)
      setErrorSearch(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getUsers()
  }, [])

  async function changeOfUser(objOfuser) {
    try {
      const resolve = await fetch(`https://jsonplaceholder.typicode.com/users/${objOfuser.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: objOfuser.name,
          email: objOfuser.email
        })
      })

      if (!resolve.ok) {
        throw new Error("Не удалось изменить пользователя")
      }

      const result = await resolve.json();

      setUsers(prev => {
        return prev.map(user => {
          if (user.id === result.id) {
            return {
              ...user,
              ...result
            }
          } else {
            return user
          }
        })
      })
    } catch (error) {
      alert(error.message)
    }
  }

  async function deleteUser(id) {
    const resolve = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE"
    })

    if (!resolve.ok) {
      throw new Error("Что-то пошло не так")
    }

    setUsers(prev => prev.filter(user => user.id !== id))
  }

  async function createUser(objOfUser) {
    try {
      const resolve = await fetch(`https://jsonplaceholder.typicode.com/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(objOfUser)
      })

      if (!resolve.ok) {
        throw new Error("Не удалось создать пользователя")
      }

      const result = await resolve.json()
      setUsers(prev => {
        return [...prev, result]
      })

    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div className='container'>
      <div className='searchLocation'>
        <label htmlFor="search" className='nameOfSearch'>Поиск пользователя</label>
        <i className="fa fa-search " aria-hidden="true"></i>
        <input id="search"
          type='text'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder='Введите имя или Email'
          className='searchInput'
        />
        <AddUser createUser={createUser} />
      </div>

      {loading && <div className='loading'><i className="fa fa-circle-o-notch fa-spin fa-3x fa-fw"></i> Ищем пользователей</div>}
      {errorSearch && <div className='error'><i className="fa fa-exclamation" aria-hidden="true"></i> Ничего не нашли</div>}
      <FilterUsers
        users={users}
        searchQuery={searchQuery}
        deleteUser={deleteUser}
        changeOfUser={changeOfUser}
      />
    </div>
  )
}

export default App;
