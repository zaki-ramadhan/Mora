const Form = ({ className = "", children }) => {
  return (
    <form className={`min-w-sm max-w-2xl mx-auto ${className}`}>
      {children}
    </form>

  )
}

export default Form
