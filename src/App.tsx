import { useState } from 'react'
import './App.css'
import { Banner } from './components/Banner'
import { CardEvent } from './components/CardEvent'
import { EventForm } from './components/EnventForm'
import { Theme } from './components/Theme'

function App() {

  const themes = [
    {
      id: 1,
      nome: 'front-end'
    },
    {
      id: 2,
      nome: 'back-end'
    }, {
      id: 3,
      nome: 'devops'
    }, {
      id: 4,
      nome: 'inteligência artificial'
    }, {
      id: 5,
      nome: 'data science'
    }, {
      id: 6,
      nome: 'cloud'
    }
  ]


  const [events, setEvents] = useState([
    {
      cape: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png',
      theme: themes[0],
      date: new Date(),
      title: 'Mulheres no Front',
    }
  ])

  function addEvent(event) {
    setEvents([...events, event])
  }

  return (
    <main>
      <header>
        <img src='/logo.png' alt='' />
      </header>
      <Banner />
      <EventForm themes={themes} submitForm={addEvent} />
      <section className='container'>
        {themes.map(function (theme) {
          if (!events.some(function (event){
              return event.theme.id == theme.id
          })){ return null}
          return (
            <section key={theme.id}>
              <Theme theme={theme} />
              <div className='events'>
                {events.filter(function (event) {
                    return event.theme.id == theme.id
                })
                .map(function (event, index) {
                  return <CardEvent event={event} key={index} />
                })} </div>

            </section>
          )
        })}

      </section>

    </main>
  )
}

export default App