import './cardevent.styles.css'

export function CardEvent({event}) {
    return (
        <div className='card-event'>
            <img src={event.cape} alt={event.title}/>
            <div className='card-body'>
                <p className='tag'>
                    {event.theme.nome}
                </p>
                <p className='date'>
                    {event.date.toLocaleDateString('pt-BR')}
                </p>
                <h4 className='title'>
                    {event.title}
                </h4>
            </div>
        </div>
    )
}