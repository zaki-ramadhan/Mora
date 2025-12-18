const Input = ({ type = "", id = "", placeholder = "", className = "" }) => {
  return (
    <input
      type={type}
      id={id}
      className={`bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 inline-block w-full p-3 dark:bg-gray-800 dark:border-gray-700 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:focus:outline dark:focus:outline-blue-500 ${className}`}
      placeholder={placeholder}
      required />
  )
}

export default Input
