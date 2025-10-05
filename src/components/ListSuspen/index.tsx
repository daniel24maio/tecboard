import './listsuspen.styles.css'

export function ListSuspen({ items, ...rest }) {
    return (
        <select {...rest} className='listsuspen-form' defaultValue="">
            <option value="" disabled>Selecione uma opção</option>
            {items.map(function (item) {
                return <option key={item.id} value={item.id}>{item.nome}</option>
            }
            )
            }
        </select>
    )
}