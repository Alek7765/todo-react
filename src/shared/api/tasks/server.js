const URL = 'http://localhost:3001/tasks'

const headers = {
  'Content-Type': 'application/json',
}

const serverAPI = {
  getAll: () => {
    return fetch(URL).then((response) => response.json()) // res - ответ от сервера преобразовываем в нужный формат json()
  },

  getById: (id) => {
    return fetch(`${URL}/${id}`)
      .then((response) => response.json())
  },

  add: (task) => {
    return fetch(URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(task),
    })
      .then((response) => response.json())
  },

  delete: (id) => {
    return fetch(`${URL}/${id}`, { method: 'DELETE', })
  },

  deleteAll: (tasks) => {
    return Promise.all(
      tasks.map(({ id }) =>  serverAPI.delete(id))
    )
  },

  toggleComplete: (id, isDone) => {
    return fetch(`${URL}/${id}`, {
      method: "PATCH", // частичное изменение ресурса
      headers,
      body: JSON.stringify({ isDone }) // ресурс, который хотим изменить
    })
  },
}

export default serverAPI