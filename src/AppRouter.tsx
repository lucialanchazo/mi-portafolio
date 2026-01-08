import { BrowserRouter, Route, Routes } from "react-router"
import { Porfolio, Domus } from "./paginae";
import { Navigate } from "react-router";
import Ilustracion from './paginae/Ilustracion';
import ObrasPictoricas from './paginae/ObrasPictoricas';
import Tatuajes from './paginae/Tatuajes';
import Otros from './paginae/Otros';
import Xilografia from './paginae/Xilografia';
import Accesorios from './paginae/Accesorios';

export const AppRouter = () => {
    return (
        <BrowserRouter basename="/mi-portafolio/">
        
        <Routes>

<Route path="/" element={<Domus />}/>
<Route path="/porfolio" element= { <Porfolio />}/>

<Route path="/porfolio/ilustracion" element={<Ilustracion />} />
<Route path="/porfolio/obraspictoricas" element={<ObrasPictoricas />} />
<Route path="/porfolio/tatuajes" element={<Tatuajes />} />
<Route path="/porfolio/otros" element={<Otros />} />
<Route path="/porfolio/xilografia" element={<Xilografia />} />
<Route path="/porfolio/accesorios" element={<Accesorios />} />






<Route path="*" element={<Navigate to='/'/>} />

        </Routes>
        
        </BrowserRouter>
    )
}