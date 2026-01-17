import { useRecoilValue, useSetRecoilState } from 'recoil';
import { tarefasFiltradasSelector } from '../seletores/tarefasFiltrasSeletor';
import { tarefasAtom } from '../atoms/tarefasAtom';
import {List, ListItem, Icones} from './styles';

export function TarefaList () {
    const tarefas = useRecoilValue (tarefasFiltradasSelector);
    const setTarefas = useSetRecoilState (tarefasAtom);

    function toggleConcluida (id: number) {

        setTarefas (prev =>
            prev.map (t=>
                t.id === id ? {...t, concluida: !t.concluida} : t
            )
        );
    }


    function removerTarefa (id: number) {
        setTarefas (prev => prev.filter (t=> t.id !== id ));

    }

    return (

        <List>

            {tarefas.map (tarefa => (
                <ListItem key = {tarefa.id}>
                    <span
                    style={{textDecoration: tarefa.concluida ? "line-through" : "none",}}
                    >
                 {tarefa.texto}
                    
                    </span>

                 <Icones>
                   <button onClick={() => toggleConcluida(tarefa.id)}>✔</button>
                   <button onClick={() => removerTarefa(tarefa.id)}>🗑️</button>
                 </Icones>
                
                
                
                </ListItem>
            ))}



        </List>
    )
}