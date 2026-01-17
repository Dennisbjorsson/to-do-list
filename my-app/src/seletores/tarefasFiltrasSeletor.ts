import { selector } from 'recoil';
import { tarefasAtom } from '../atoms/tarefasAtom';
import { filtroAtom } from '../atoms/filtroAtom';


export const tarefasFiltradasSelector = selector({

    key: 'tarefasFiltradasSelector',
    get: ({ get }) => {
        const tarefas = get(tarefasAtom);
        const filtro = get (filtroAtom);
      
       switch (filtro) {
        case 'concluidas':
            return tarefas.filter (t=> t.concluida);
            case 'pendentes':
                return tarefas.filter (t=> !t.concluida);

                default:
                return tarefas;
    
    }

  },

})