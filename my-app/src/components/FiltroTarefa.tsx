import { useSetRecoilState } from "recoil";
import { filtroAtom } from "../atoms/filtroAtom";


export function FiltroTarefa () {

    const setFiltro = useSetRecoilState (filtroAtom);


    return (

        <div>

            <button onClick={()=> setFiltro("todas")}>Todas</button>
            <button onClick={()=> setFiltro("concluidas")}>Concluidas</button>
            <button onClick={()=> setFiltro("pendentes")}>Pendentes</button>




        </div>
    );
}