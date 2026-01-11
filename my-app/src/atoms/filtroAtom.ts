import { atom } from "recoil";


export type Filtro = 'todas' | 'concluidas' | 'pendentes'; 

export const filtroAtom= atom<Filtro>({

    key: 'filtroAtom',
    default: 'todas',
})



