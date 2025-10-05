import { Button } from "../Button";
import { FieldsetForm } from "../FieldsetForm";
import { InputForm } from "../InputForm";
import { LabelForm } from "../LabelForm";
import { ListSuspen } from "../ListSuspen";
import { TitleForm } from "../TitleForm";
import './enventform.styles.css'

export function EventForm({themes , submitForm} ) {

  function isSubmitForm(formaData) {
    console.log('Inicio')
    const event = {
      capa: formaData.get('capa'),
      theme: themes.find(function (item) {
        return item.id == formaData.get('theme')
    }),
      date: new Date(formaData.get('dateEvent')),
      title: formaData.get('nameEvent'),
    }
    submitForm(event)
  }

  return (
    <form className='form-evento' action={isSubmitForm}>
      <TitleForm>
        Preencha para criar um evento:
      </TitleForm>
      <div className='fields-form'> 
        <FieldsetForm>
          <LabelForm htmlFor="nameEvent">
            Qual e o nome do envento?
          </LabelForm>
          <InputForm
            type="text"
            id='nameEvent'
            placeholder='Summer dev hits'
            name='nameEvent'
          />
        </FieldsetForm>
         <FieldsetForm>
          <LabelForm htmlFor="capa">
            Qual o endereço da imagem da capa?
          </LabelForm>
          <InputForm
            type="text"
            id='capa'
            placeholder='http://...'
            name='capa'
          />
        </FieldsetForm>
        <FieldsetForm>
          <LabelForm htmlFor="dateEvent">
            Data do envento?
          </LabelForm>
          <InputForm
            type='date'
            id='dateEvent'
            placeholder='Summer dev hits'
            name='dateEvent'
          />
        </FieldsetForm>
        <FieldsetForm>
          <LabelForm htmlFor="themeEvent">
            Tema do evento
          </LabelForm>
         <ListSuspen id="theme"  name="theme" items={themes} />
        </FieldsetForm>
      </div>
      <div className='actions'>
        <Button>
          Criar evento
        </Button>
      </div>
    </form>
  )
}