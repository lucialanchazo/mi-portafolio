import { NavLink, useLocation } from "react-router";
import "./estilus.css";
import { Home, Instagram, Loader2, Mail, MapPin, Menu, Phone } from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,

} from "@/components/ui/navigation-menu"

import { Card, CardContent } from "@/components/ui/card"

import { useEffect, useState } from "react";
import { Toggle } from "@/components/ui/toggle"
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button";

import { Calendar } from "@/components/ui/calendar"
import { useNavigate } from "react-router"; 



export const Porfolio = () => {

  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash) as HTMLElement;
      if (element) {
        element.scrollIntoView();
      }
    }
  }, [location]);
  

  const tarjetasPorfolio = [
  { id: 1, titulo: "Ilustración digital", link: "/porfolio/Ilustracion", imagen: "/imagenes/ilustracion/cordero xilo2.jpg" },
  { id: 2, titulo: "Obras pictóricas", link: "/porfolio/ObrasPictoricas", imagen: "/imagenes/obraspictoricas/durmiendo.jpg" },
  { id: 3, titulo: "Diseño de tatuajes", link: "/porfolio/Tatuajes", imagen: "/imagenes/tatus/conejillo 1.jpg" },
  { id: 4, titulo: "Estampación xilográfica", link: "/porfolio/Xilografia", imagen: "/imagenes/xilo/pucca.jpg" },
  { id: 5, titulo: "Accesorios personalizados", link: "/porfolio/Accesorios", imagen: "/imagenes/charms/charm1.jpg" },
  { id: 6, titulo: "Otros", link: "/porfolio/Otros", imagen: "/imagenes/otros/cordero.jpg" },
];

  const navigate = useNavigate();


  const [estLoading, setEstLoading] = useState<boolean>(false);

  const [dies, setDies] = useState<Date>();

 const [videreMenu, setvidereMenu] = useState<boolean>(true);

 const handleResize = () => {

  if (window.innerWidth <= 640 ) {
    setvidereMenu(false)
  } else {
    setvidereMenu(true)
  }
 }

 useEffect(() => {

 window.addEventListener('resize', handleResize)
   return () => {
    window.addEventListener('resize', handleResize)
  
   }
 }, [])

 const mittereSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
e.preventDefault();

setEstLoading(true);

await new Promise(resolve => setTimeout(resolve, 2000));

setEstLoading(false);

window.location.reload();
 }
 
 
    return (
    <div className="porfolio">

      <Toggle 
      className="fixed top-2 right-2 z-50 bg-gray-200 hover:bg-gray-300 sm:hidden"
      onClick={() => setvidereMenu( !videreMenu )}
      >
      <Menu className="size-9" /> 
  
  
    

    </Toggle>


      {
        videreMenu && (

          <nav className="extra-nav flex flex-col sm:flex-row justify-between px-3">

<NavLink to="/">
      <Home className="icon-home" />
     </NavLink>

     <NavigationMenu>
    <NavigationMenuList className="flex flex-col sm:flex-row">
    
    
    <NavigationMenuItem>
      <a href="#">
         <NavigationMenuLink className={`${navigationMenuTriggerStyle()} text-md hover:bg-[#fb93c4] hover:text-white transition-all `} >
         Portada
          </NavigationMenuLink>
      </a>
    </NavigationMenuItem>

<NavigationMenuItem>
      <a href="/porfolio#curriculum">
         <NavigationMenuLink className={`${navigationMenuTriggerStyle()} text-md hover:bg-[#fb93c4] hover:text-white transition-all `} >
         Sobre mí
          </NavigationMenuLink>
      </a>
    </NavigationMenuItem>

    <NavigationMenuItem>
      <a href="/porfolio#servicios">
         <NavigationMenuLink className={`${navigationMenuTriggerStyle()} text-md hover:bg-[#fb93c4] hover:text-white transition-all `} >
         Servicios
          </NavigationMenuLink>
      </a>
    </NavigationMenuItem>
   
    <NavigationMenuItem>
      <a href="/porfolio#contactus">
         <NavigationMenuLink className={`${navigationMenuTriggerStyle()} text-md hover:bg-[#fb93c4] hover:text-white transition-all `} >
Contacto
          </NavigationMenuLink>
      </a>
    </NavigationMenuItem>

  </NavigationMenuList>
  </NavigationMenu>


      </nav>

        )

      }
      
     
     <header className="titulus">

  <h1>Porfolio</h1>

  <div
    id="titulus-porfolio"
    className="titulus-img bg-cover bg-center w-full h-[70vh]" 
    style={{
      backgroundImage: `url('./imagenes/retal2.jpeg')`, 
    }}
 
  ></div>

  <p>Lucía Lanchazo Sánchez</p>
</header>

<div className="fondo"
>
  <div className="contenido">
<section id="curriculum" className="w-ful py-16 px-4 flex justify-center container mx-auto opacity-80"
style={{
      backgroundImage: `url('./imagenes/encaje.jpeg')`,
    }}
>

  <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12">

    {/* -------------------- COLUMNA IZQUIERDA -------------------- */}
    <div className="flex flex-col gap-3">

      {/* ILUSTRACIÓN + PRESENTACIÓN */}
      <div className="flex gap-8 items-center bg-white shadow-md p-6 rounded-lg">
        <img
          src="./imagenes/perfil2.jpg"
          className="w-90 h-60 object-cover rounded-lg border"
          alt="tu ilustración"
        />

        <div id="curriculum-yo">
          <h2 className="text-3xl font-bold text-gray-900">Lucía Lanchazo Sánchez</h2>
          <p className="text-gray-700 mt-2">
            Soy ilustradora y diseñadora especializada en arte digital, creacción de obras pictóricas, diseño de tatuajes, creación de bisutería entre otros. Mi trabajo fusiona
            técnicas tradicionales y digitales para crear imágenes con identidad propia.
          </p>
        </div>
      </div>

      {/* SERVICES */}
      <div 
      id="curriculum-servicios"
      className="bg-white shadow-md p-6 rounded-lg "
      
      >
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Servicios</h3>

  <ul className="space-y-2 text-gray-700">
    <li>• Ilustración digital</li>
    <li>• Diseño editorial</li>
    <li>• Diseño de tatuajes</li>
    <li>• Arte tradicional y obras pictóricas</li>
    <li>• Accesorios creados a mano</li>
  </ul>
  
</div>

      {/* EDUCACIÓN */}
      <div 
      id="curriculum-educacion"
      className="bg-white shadow-md p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Educación</h3>

        <ul className="space-y-2 text-gray-700">
          <li><strong>2021–2025 ·</strong> Bellas Artes – UPV</li>
          <li><strong>2019–2021 ·</strong> Bachillerato Artístico – IES Vicent Andrés Estellés</li>
        </ul>
      </div>

      {/* EXPERIENCIA */}
      <div 
      id="curriculum-experiencia"
      className="bg-white shadow-md p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Experiencia</h3>

        <ul className="space-y-2 text-gray-700">
          <li><strong>Freelance ilustradora</strong> (álbumes, carteles, tatuajes, encargos)</li>
          <li><strong>Ilustración para empresa en campaña</strong> (Día contra la Violencia de Género)</li>
          <li><strong>Exposición colectiva</strong> IES Vicent Andrés Estellés en Casa de la Cultura de Burjassot</li>
        </ul>
      </div>

    </div>


    {/* -------------------- COLUMNA DERECHA -------------------- */}
    <div className="flex flex-col gap-3">

      {/* CONTACTO */}
      <div 
      id="curriculum-contacto"
      className="bg-white shadow-md p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Contacto</h3>

        <p className="flex items-center gap-2 text-gray-700"><Mail /> dolorlucido@gmail.com</p>
        <p className="flex items-center gap-2 text-gray-700 mt-2"><Phone /> +34 655 48 69 96</p>
        <p className="flex items-center gap-2 text-gray-700 mt-2"><Instagram /> @dolorlucido</p>
      </div>

      {/* LENGUAJES */}
      <div 
      id="curriculum-idiomas"
      className="bg-white shadow-md p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Idiomas</h3>

        <p className="text-gray-700">Español — Nativo</p>
        <p className="text-gray-700">Inglés — B2</p>
      </div>

      {/* SKILLS */}
      <div 
      id="curriculum-habilidades"
      className="bg-white shadow-md p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Habilidades</h3>

        <ul className="space-y-2 text-gray-700">
          <li>• Dibujo y pintura tradicional</li>
          <li>• Ilustración y diseño digital</li>
          <li>• Creación de accesorios y bordados</li>
          <li>• Creatividad y versatilidad en proyectos artísticos</li>
          <li>• Diseño y desarrollo de aplicaciones y páginas web sencillas </li>
          <li>• Branding / Narrativa visual / Storytelling</li>
        </ul>
      </div>

    </div>
  

  </div>
 
</section>


<section
  id="servicios"
  className="w-full py-16 px-4 bg-white text-gray-700 flex justify-center"
>
  <div className="w-full max-w-6xl flex flex-col items-center gap-10">
    <h2 className="text-7xl "
     style={{ fontFamily: '"Pinyon Script", cursive' }}
    >Servicios</h2>

    <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
      {tarjetasPorfolio.map((t) => (
        <NavLink key={t.id} to={t.link} className="block">
        <Card
          key={t.id}
          className="cursor-pointer w-[220px] h-[220px] lg:w-80 md:w-96 transition all bg-gray-100 text-black hover:bg-pink-300 hover:text-white"
          onClick={() => navigate(t.link)}
        >
          <CardContent className="flex flex-col items-center justify-center gap-3 h-full"
          
          >
            <img
              src={t.imagen}
              alt={t.titulo}
              className="w-60 h-42 object-cover rounded-md border "
            />
            <h3 className="text-2xl text-center"
             style={{ fontFamily: '"Pinyon Script", cursive' }}
            >{t.titulo}</h3>
          </CardContent>
        </Card>
        </NavLink>
      ))}
    </div>
  </div>
  
</section>



<section id="contactus" 
className="w-full py-12 bg-gray-100 bg-cover opacity-90 flex items-center"
style={{
      backgroundImage: `url('./imagenes/ñam2.png')`,
       backgroundPosition: "center",
    }}
>

        <div className="container mx-auto max-w-5xl px-4">

          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Solicitud de encargos</h2>
          
          <div className="flex flex-col lg:flex-row gap-8 items-center">

            {/* Mapa de Google Maps */}
            <div className="hidden lg:block w-full lg:w-1/2 rounded-lg overflow-hidden shadow-lg">
              <div className="aspect-square">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12317.428968814325!2d-0.35178329060163455!3d39.48384720878339!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd60488258df2ba7%3A0xe3abb39ef4edbfba!2sBellas%20Artes%20Polit%C3%A9cnica!5e0!3m2!1ses!2ses!4v1762708583505!5m2!1ses!2ses" 
                className="w-full h-full rounded-lg"
                style={{ border: 0}} 
                allowFullScreen
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"></iframe>
              </div>
            </div>

            {/* Formulario */}
            <div className="w-full max-w-md mx-auto lg:max-w-none lg:w-1/2 ">
             
              <form  
              className="space-y-6 bg-white p-8 rounded-lg shadow-lg aspect-square"
              onSubmit={mittereSubmit}>
                
              
                
                <div className="space-y-2">

                <Label htmlFor="nomen">Nombre</Label>
                <Input id="nomen" required />

                </div>
                
                <div className="space-y-2">
              
               <Label htmlFor="cognomen">Apellidos</Label> 
                <Input id="cognomen" required />

                </div>

                <div className="space-y-2">


                  <Label>Tipo de encargo</Label>


                  <Select required>
  <SelectTrigger className="border-gray-200 bg-white text-gray-900">
    <SelectValue placeholder="Seleccionar tipo de encargo" />
  </SelectTrigger>
  <SelectContent className="bg-white">
    <SelectItem value="digitale">Ilustración digital</SelectItem>
    <SelectItem value="tradicionale">Ilustración tradicional</SelectItem>
        <SelectItem value="pictori">Obra pictórica</SelectItem>
    <SelectItem value="tatuaje">Diseño de tatuaje</SelectItem>
    <SelectItem value="tatuaje">Estampa xilográfica</SelectItem>
    <SelectItem value="merchan">Accesorios personalizados</SelectItem>
    <SelectItem value="otros">Otros</SelectItem>

 
  </SelectContent>
</Select>


                </div>

                <div className="space-y-2">

                  <Label>Fecha de entrega</Label>

                  <Popover>
  <PopoverTrigger asChild>
     <Button variant={"outline"}>
      { dies ? dies.toLocaleDateString() : <span>Selecciona una fecha</span>}

  </Button>
  </PopoverTrigger>

  <PopoverContent>
    <Calendar
    mode="single"
    selected={dies}
    onSelect={setDies}
    className="rounded-lg border"
  />

  </PopoverContent>
 
</Popover>

                </div>

              <Button
               type="submit"
               className="w-full bg-[rgb(237,112,172)] hover:bg-[rgb(207,91,147)] text-white text-md"
               disabled={estLoading}
               >
                
              
              {
                estLoading 
                ? (<Loader2 className="mr-2 h-4 w-4 animate-spin"/>) 
                : null

              }

              {
                estLoading 
                ? "Enviando"
                : "Enviar solicitud"
              }
              
                
              </Button>
              
              </form>
            </div>
          </div>
        </div>
          </section>
        </div>
      </div>
    
         <footer className="w-full bg-[rgb(151,76,112)] text-gray-300 py-12">
  <div className="flex flex-col md:flex-row md:justify-around gap-8 max-w-3xl mx-auto">

    {/* Información de contacto */}
    <div className="space-y-4 text-center md:text-left">
      <h3 className="text-xl font-bold text-white">Información de Contacto</h3>
      <div className="space-y-2">
        <p className="flex items-center gap-2 justify-center md:justify-start">
          <Phone className="w-5 h-5" /> +34 655 48 69 96
        </p>
        <p className="flex items-center gap-2 justify-center md:justify-start">
          <Mail className="w-5 h-5" /> dolorlucido@gmail.com
        </p>
        <p className="flex items-center gap-2 justify-center md:justify-start">
          <MapPin className="w-5 h-5" /> Valencia, España
        </p>
      </div>
    </div>

    {/* Redes Sociales */}
<div className="space-y-4 text-center md:text-left text-gray-300">
  <h3 className="text-xl font-bold text-white">Sígueme</h3>
  
  <div className="flex flex-col items-center md:items-start gap-4">

 
    <a
      href="https://www.tiktok.com/@dolorlucido"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-white text-lg"
    >
      TikTok : @dolorlucido
    </a>

    
    <a
      href="https://www.instagram.com/dolorlucido"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-white text-lg flex items-center gap-2"
    >
      <Instagram className="w-8 h-8" />
      : @dolorlucido
    </a>

  </div>
</div>


  </div>
</footer>



   
   </div>
  )
}


