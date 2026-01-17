import { useState } from "react";
import { useSetRecoilState } from "recoil";
import { tarefasAtom } from "../atoms/tarefasAtom";
import { Form, Input, Button } from "./styles";

export function TarefaForm () {

    const [text, setText] = useState ("");
    const setTarefas = useSetRecoilState (tarefasAtom);

    function handleSubmit (e: React.FormEvent) {

        e.preventDefault();
        if (!text.trim()) return;

        setTarefas (prev => [
            ... prev,
            {
                id: Date.now(),
                texto: text,
                concluida: false,
            },
        ])

        setText ("");

}

return (
    <Form onSubmit={handleSubmit}>

        <Input
        value={text}
        onChange={e =>  setText(e.target.value)}
        placeholder="Nova Tarefa"
        
        />

          <Button type="submit">Adicionar</Button>
      
        

    </Form>

   
);
}