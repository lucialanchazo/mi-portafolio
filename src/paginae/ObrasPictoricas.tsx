import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";


interface SeriesImage {
  src: string;
}

interface ImageInfo {
  title?: string;
  material?: string;
  year?: string;
  size?: string;
}

interface ImageData {
  src?: string;
  description: string;
  info?: ImageInfo;
  series?: SeriesImage[];
}


const ObrasPictoricas = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);
  const [showSingle, setShowSingle] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

 
  const images: ImageData[] = [
    {
      src: "/mi-portafolio/imagenes/obraspictoricas/infancia.jpg",
      description:
        "Obra en la que experimento con el collage de acrílico y la superposición de telas, fusionando imágenes y elementos simbólicos de mi infancia junto con elementos actuales que me inspiran.",
      info: {
        title: "Baúl de los recuerdos, 2024",
         year: "100x81cm",
        material: "Acrílico y telas sobre contrachapado",
       
      },
    },
    {
      src: "/mi-portafolio/imagenes/obraspictoricas/patitofeo.jpeg",
      description:
        "Obra en la que experimento por primera vez con la encáustica, explorando sus posibilidades mientras realizo un autorretrato de mi infancia.",
      info: {
        title: "Patito feo, 2024",
         year: "61x50cm",
        material: "Encáustica sobre contrachapado",
       
      },
    },
    {
      src: "/mi-portafolio/imagenes/obraspictoricas/recuerdo.jpg",
      description:
        "La obra representa una escena de dos figuras infantiles  que se sitúan en un espacio doméstico cargado de nostalgia. A través de una paleta cálida y contrastada también con tonos fríos se crea una atmósfera entre lo íntimo y lo onírico. El uso de ceras de colores remite al trazo espontáneo propio de la niñez, aportando cierta cualidad naif, este recurso busca evocar la mirada pura de los niños frente a la complejidad emocional de un adulto. El espejo roto y el texto incorporado hacen referencia a un poema de Sylvia Plath llamado “Child” cuyo tono refleja esa realidad inevitable del paso del tiempo, la pérdida de la inocencia y la persistencia del recuerdo. El espejo además actúa como un umbral entre lo real y lo emocional, sugiriendo reflexión sobre la identidad y la mirada hacia el pasado. Inspirada en el simbolismo, la obra busca transmitir un estado interior antes que una narrativa, utilizando los símbolos, el color y la palabra como vehículos de introspección.",
      info: {
        title: "Metamorfosis de la infancia, 2025",
        year: "92x73cm",
        material: "Acrílico y ceras sobre contrachapado",
      
      },
    },
    {
      src: "/mi-portafolio/imagenes/obraspictoricas/durmiendo.jpg",
      description:
        "La obra representa una escena onírica en la que una figura femenina yace dormida junto a un cordero. Este animal actúa como un símbolo del yo infantil, representando la inocencia, la vulnerabilidad y la pureza que permanecen en la memoria. Al situar la figura femenina en donde me represento actualmente el cuadro se convierte en un autorretrato doble, una convivencia entre mi presente y mi pasado. En referencia a los elementos del entorno, las estrellas espirales y formas doradas evocan al lenguaje del surrealismo, donde los sueños, el subconsciente y la poesía interior cobran sentido, las formas representan el fluir del pensamiento y la conexión entre el descanso y la imaginación. Respecto al color, el uso predominante del azul crea una atmosfera introspectiva pero también sugiere cierta tristeza vinculada al paso del tiempo. Frente a ello, los amarillos irrumpen como una luz que simboliza los recuerdos cálidos. La obra en definitiva explora la unión entre el sueño y la identidad, transformando la memoria personal en un espacio poético y simbólico.",
      info: {
        title: "Donde duermen los recuerdos, 2025",
         year: "92x73cm",
        material: "Acrílico sobre contrachapado",
       
      },
    },

     {
      src: "/mi-portafolio/imagenes/obraspictoricas/cumple.jpg",
      description: "En este cuadro busco reconectar con mi yo de antes y mi yo de ahora. Me represento junto a mi versión infantil en un mismo cumpleaños; ambas imágenes proceden de celebraciones reales, como una forma de unir dos momentos clave de mi vida. A través de tonos pastel y una estética asociada a la infancia, abordo la inocencia como punto de partida y su transición hacia una etapa en la que, a los veinte años, empiezo a sentirme perdida. Aunque el tiempo marca diferencias visibles entre ambas figuras, el fondo y la composición refuerzan la idea de que sigo siendo la misma persona. La obra dialoga con mi TFG sobre la inocencia infantil y su transformación, y toma como referente visual el universo de Melanie Martinez, especialmente la estética Cry Baby y canciones como Pity Party donde la celebración convive con una sensación de vacío. El cuadro funciona así como un reencuentro íntimo entre lo que fui y lo que soy.",
      info: {
        title: "Velas encendidas, 2025",
         year: "70x62cm",
        material: "Acrílico sobre contrachapado",
       
      },
    },

    {
      src: "/mi-portafolio/imagenes/obraspictoricas/abs1.jpg",
      description:
        "Obra en la que me dejo fluir con el uso del acrílico, abrazando incluso los errores inesperados y permitiendo que la pintura evolucione libremente, logrando una abstracción especialmente interesante.",
      info: {
        title: "Confusión, 2024",
         year: "40x40cm",
        material: "Acrílico sobre contrachapado",
       
      },
    },

    {
      src: "/mi-portafolio/imagenes/obraspictoricas/abs2.jpg",
      description:
        "Obra en la que me dejo fluir con el uso del acrílico, abrazando incluso los errores inesperados y permitiendo que la pintura evolucione libremente, logrando una abstracción especialmente interesante en donde destaca sobre todo la textura.",
      info: {
        title: "Ruido, 2024",
         year: "40x40cm",
        material: "Acrílico sobre contrachapado",
       
      },
    },

    {
      description:
        "Serie en la que se exploran la expresión y el uso de materiales desde la sensibilidad. Se trasciende de la bidimensionalidad, de modo que los elementos destacan más allá del soporte.",
      info: {
        title: "Sucesión, 2023",
           year: "21x16cm (cada uno)",
        material: "Acrílico, cera de velas, algodón, flores y vendas sobre cristal",
     
      },
      series: [
        { src: "/mi-portafolio/imagenes/obraspictoricas/1.jpg" },
        { src: "/mi-portafolio/imagenes/obraspictoricas/2.jpg"},
        { src: "/mi-portafolio/imagenes/obraspictoricas/3.jpg" },
        { src: "/mi-portafolio/imagenes/obraspictoricas/4.jpg" },
        { src: "/mi-portafolio/imagenes/obraspictoricas/5.jpg" },
        { src: "/mi-portafolio/imagenes/obraspictoricas/6.jpg" },
        { src: "/mi-portafolio/imagenes/obraspictoricas/7.jpg" },
        { src: "/mi-portafolio/imagenes/obraspictoricas/8.jpg" },
      ],
    },
  ];

 
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBackToServicios = () => {
    navigate("/porfolio#servicios");
  };

  const series = selectedImage?.series; // variable segura para TypeScript

  const handleNext = () => {
    if (!series) return;
    setCurrentIndex((prev) => (prev + 1) % series.length);
  };

  const handlePrev = () => {
    if (!series) return;
    setCurrentIndex((prev) => (prev === 0 ? series.length - 1 : prev - 1));
  };

  return (
    <div className="w-full min-h-screen bg-white flex flex-col items-center p-6">
      <button
        onClick={handleBackToServicios}
        className="self-start mb-4 text-pink-400 hover:text-black transition"
      >
        ← Volver
      </button>

      <h1
        className="text-6xl mb-4 text-pink-400"
        style={{ fontFamily: '"Pinyon Script", cursive' }}
      >
        Portfolio de Obras Pictóricas
      </h1>

      <p className="text-lg text-pink-300 mb-8 text-center">
        Haz click para ver más info
      </p>

    
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
        {images.map((img, i) => (
          <div
            key={i}
            className="rounded-2xl shadow-lg bg-white hover:bg-pink-200 p-6 cursor-pointer transition-all"
            onClick={() => {
              setSelectedImage(img);
              setShowSingle(false);
              setCurrentIndex(0);
            }}
          >
            {img.src && (
              <img
                src={img.src}
                className="w-full max-h-67 object-contain mb-4 rounded"
              />
            )}

            {img.series && (
              <div className="grid grid-cols-4 gap-3">
                {img.series.map((sImg, idx) => (
                  <img
                    key={idx}
                    src={sImg.src}
                    className="w-full h-24 object-cover rounded"
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

   
{selectedImage && (
  <div
    className="fixed inset-0 bg-gray-100 bg-opacity-70 flex items-center justify-center p-6 z-50"
    onClick={() => setSelectedImage(null)}
  >
    <div
      className="relative bg-white p-8 rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-auto"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="absolute top-3 right-3 bg-gray-200 px-3 py-1 rounded-full"
        onClick={() => setSelectedImage(null)}
      >
        ✕
      </button>

      <div className="flex flex-col lg:flex-row gap-8">
    
        <div className="flex-1 flex justify-center items-center">
          {series ? (
            showSingle ? (
              <div className="relative flex items-center">
                <button
                  className="absolute left-0 p-2 bg-gray-200 rounded-full"
                  onClick={handlePrev}
                >
                  <ChevronLeft size={30} />
                </button>
                <img
                  src={series[currentIndex].src}
                  className="max-w-[500px] max-h-[70vh] object-contain mx-4"
                />
                <button
                  className="absolute right-0 p-2 bg-gray-200 rounded-full"
                  onClick={handleNext}
                >
                  <ChevronRight size={30} />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-4">
                {series.map((sImg, idx) => (
                  <img
                    key={idx}
                    src={sImg.src}
                    className="w-40 h-40 object-contain cursor-pointer"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowSingle(true);
                    }}
                  />
                ))}
              </div>
            )
          ) : (
            selectedImage.src && (
              <img
                src={selectedImage.src}
                className="max-w-[500px] max-h-[70vh] object-contain"
              />
            )
          )}
        </div>

        <div className="flex-1 flex flex-col justify-start">
          <p className="text-gray-700 text-base leading-relaxed">
            {selectedImage.description}
          </p>

          {series && showSingle && (
            <button
              className="mt-4 text-sm underline text-gray-600"
              onClick={() => setShowSingle(false)}
            >
              Volver a la vista general
            </button>
          )}

        
          {selectedImage.info && (
            <div className="mt-6 text-sm text-gray-500 flex flex-col gap-1">
              {selectedImage.info.title && (
                <p className="italic">{selectedImage.info.title}</p>
              )}
              <p>
                {selectedImage.info.material}
                {selectedImage.info.year && ` · ${selectedImage.info.year}`}
              </p>
              {selectedImage.info.size && <p>{selectedImage.info.size}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
)}

    </div>
  );
};

export default ObrasPictoricas;




