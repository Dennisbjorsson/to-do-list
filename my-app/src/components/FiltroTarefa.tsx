import { useSetRecoilState } from "recoil";
import { filtroAtom } from "../atoms/filtroAtom";
import { FiltroContainer, FiltroButton } from "./styles";
 


export function FiltroTarefa () {

    const setFiltro = useSetRecoilState (filtroAtom);


    return (

        <FiltroContainer>

            <FiltroButton onClick={()=> setFiltro("todas")}>Todas</FiltroButton>
            <FiltroButton onClick={()=> setFiltro("concluidas")}>Concluidas</FiltroButton>
            <FiltroButton onClick={()=> setFiltro("pendentes")}>Pendentes</FiltroButton>


        </FiltroContainer>
    );
}