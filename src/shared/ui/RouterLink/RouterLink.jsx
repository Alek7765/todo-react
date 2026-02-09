import { BASE_URL } from "@/shared/constants"

const RouterLink = (props) => {
  const {
    to,
    children,
    ...rest
  } = props

  const handleClick = (event) => {
    event.preventDefault()
    window.history.pushState({}, '', to) //меняем url стр без перезагрузки, см выше
    window.dispatchEvent(new PopStateEvent('popstate')) //вручную генерируем popstate, чтоб роутер узнал что путь изменился и обновил свое состояние
  }

  return (
    <a href={`${BASE_URL}${to}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}

export default RouterLink