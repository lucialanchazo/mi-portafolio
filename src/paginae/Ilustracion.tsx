import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

interface ImageData {
  src: string;
  title: string;
  description: string;
}

const Ilustracion = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);

  const images: ImageData[] = [
    { src: "/mi-portafolio/imagenes/ilustracion/cordero xilo2.jpg", title: "Cordero", description: "Ilustración de un cordero con la palabra Soul." },
    { src: "/mi-portafolio/imagenes/ilustracion/pearlsangre.jpg", title: "Pearl", description: "Ilustración de la protagonista Pearl de la película Pearl dirigida por Ti West." },
    { src: "/mi-portafolio/imagenes/ilustracion/yo uwuAMARILLO.jpg", title: "Yo", description: "Ilustración en la que me intenté representar de manera ilustrativa." },
    { src: "/mi-portafolio/imagenes/ilustracion/xilo conejo def.jpg", title: "Heavenly Angel", description: "Ilustración de un conejo durmiendo entre lirios con la frase Heavenly Angel, haciendo referencia a la canción de Patience & Prudence." },
    { src: "/mi-portafolio/imagenes/ilustracion/pucca garu sin bordes.jpg", title: "Pucca y Garu", description: "Ilustración de Pucca y Garu con diversos elementos." },
    { src: "/mi-portafolio/imagenes/ilustracion/poetica2.2.jpg", title: "Laura Palmer is dead", description: "Ilustración y collage digital del personaje Laura Palmer de Twin Peaks." },
    { src: "/mi-portafolio/imagenes/ilustracion/imprimir hk 2.jpg", title: "Hollow Knight", description: "Ilustración del videojuego 2D Hollow Knight." },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


 const handleBackToServicios = () => {
  navigate("/porfolio#servicios");
};
  

  return (
    <div className="w-full min-h-screen bg-white flex flex-col items-center justify-start p-6">
      <button
        onClick={handleBackToServicios}
        className="self-start mb-4 flex items-center gap-2 text-pink-400 hover:text-black transition"
      >
        ← Volver
      </button>

      <h1 className="text-6xl mb-4 text-pink-400"
      style={{ fontFamily: '"Pinyon Script", cursive' }}
      >Porfolio de ilustración</h1>
      <p className="text-lg text-pink-300 mb-8 text-center"
      >Haz click para ver más info</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
        {images.map((img, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden shadow-lg h-72 bg-white hover:bg-pink-200 flex items-center justify-center cursor-pointer"
            onClick={() => setSelectedImage(img)}
          >
            <img src={img.src} alt={img.title} className="max-w-full max-h-full object-contain" />
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-gray-100 bg-opacity-70 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative bg-white p-4 rounded-xl shadow-2xl max-w-3xl w-full" onClick={e => e.stopPropagation()}>
            <button
              className="absolute top-2 right-2 bg-gray-200 hover:bg-gray-300 text-black px-3 py-1 rounded-full z-10"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-2 text-center">{selectedImage?.title}</h2>
            <p className="text-gray-700 mb-4 text-center">{selectedImage?.description}</p>
            <img src={selectedImage.src} className="max-w-full max-h-[70vh] object-contain mx-auto rounded" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Ilustracion;
