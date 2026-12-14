
import { useEffect, useState } from 'react';
import FilterUsers from './filter-users/filter-users';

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
      return setUsers(result)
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




  return (
    <div className='container'>
      <div className='searchLocation'>
        <label htmlFor="search" className='nameOfSearch'>Поиск пользователя</label>
        <i className="fa fa-search" aria-hidden="true"></i>
        <input id="search"
          type='text'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder='Введите имя или Email'
          className='searchInput'
        />
      </div>
      {loading && <div className='loading'><i className="fa fa-spinner" aria-hidden="true"></i> Ищем пользователей</div>}
      {errorSearch && <div className='error'><i className="fa fa-exclamation" aria-hidden="true"></i> Ничего не нашли</div>}
      <FilterUsers users={users} searchQuery={searchQuery} />
    </div>
  )
}

export default App;
