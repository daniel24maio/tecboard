import './titleform.styles.css'

export function TitleForm(props) {
  return (
    <h2 className='title-form'>
      {props.children}
    </h2>
  )
}