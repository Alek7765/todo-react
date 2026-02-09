import localAPI from "./local"
import serverAPI from "./server"

//развилка для лок использования (сервера) и в продакшене (локалсторадж)

const isLocal = import.meta.env.VITE_STATIC_BACKEND === 'true'

const tasksAPI = isLocal ? localAPI : serverAPI

export default tasksAPI