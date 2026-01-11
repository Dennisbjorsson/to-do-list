import { useRecoilValue, useSetRecoilState } from 'recoil';
import { tarefasFiltradasSelector } from '../seletores/tarefasFiltrasSeletor';
import { tarefasAtom } from '../atoms/tarefasAtom';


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

        <ul>

            {tarefas.map (tarefa => (
                <li key = {tarefa.id}>
                    <span
                    style={{textDecoration: tarefa.concluida ? "line-through" : "none",}}
                    >
                 {tarefa.texto}
                    
                    </span>

                <button onClick={() => toggleConcluida(tarefa.id)}>✔</button>
                <button onClick={() => removerTarefa(tarefa.id)}>🗑️</button>
                </li>
            ))}



        </ul>
    )
}