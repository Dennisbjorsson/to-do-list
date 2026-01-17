import { atom }from "recoil";


 export interface Tarefa {
    id: number;
    texto: string;
    concluida: boolean;
}

 export const tarefasAtom = atom <Tarefa[]> ({
    key: 'tarefasAtom',
    default: [],
});

