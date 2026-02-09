const STORAGE_KEY = 'tasks'

// будет читать таскс из локалсторадж
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch (error) {
    return []
  }
}

// записывает данные в локалсторадж
const write = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

// нужно для имитации задержки при общении с локалсторадж "будто бы с бэком"
const delay = (ms = 150) => {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

const localAPI = {
  getAll: async () => {
    await delay()

    return read()
  },

  getById: async (id) => {
    await delay()

    return read()
      .find((task) => task.id === id) ?? null
  },

  add: async (task) => {
    await delay()

    const newTask = {
      ...task,
      id: crypto?.randomUUID() ?? Date.now().toString(),
    }

    write([...read(), newTask])

    return newTask
  },

  delete: async (id) => {
    await delay()

    const tasks = read().filter((task) => task.id !== id)

    write(tasks)
  },

  deleteAll: async (tasks) => {
    await delay()

    write([])
  },

  toggleComplete: async (id, isDone) => {
    await delay()

    const tasks = read()
      .map((task) => {
        return task.id === id ? { ...task, isDone } : task
      })

    write(tasks)
  },
}

export default localAPI
