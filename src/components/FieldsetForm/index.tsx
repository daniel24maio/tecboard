import './fieldsetform.styles.css'

export function FieldsetForm({ children }) {
  return (
    <fieldset className='fieldset-form'>
      {children}
    </fieldset>
  )
}
