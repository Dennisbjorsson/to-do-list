import { TarefaForm } from './components/TarefaForm';
import { TarefaList } from './components/TarefaList';
import { FiltroTarefa } from './components/FiltroTarefa';
import { Container, Title } from './components/styles';


export default function App() {

  
  return (

    <Container>

      <Title>To-do List</Title>
      <TarefaForm />
      <FiltroTarefa />
      <TarefaList />
    
    </Container>

  )

}


  
  


