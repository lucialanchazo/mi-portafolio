import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

interface ImageData {
  src: string;
  title: string;
  description: string;
}

const Otros = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);

  const images: ImageData[] = [
    { src: "/mi-portafolio/imagenes/otros/collage1.jpg", title: "Libro intervenido 1", description: "Primera página de un libro intervenido usando la técnica de collage y dibujo a rotulador. No se busca un resultado específico, sino se explora la fluidez del proceso, espontaneidad y la creatividad." },
    { src: "/mi-portafolio/imagenes/otros/collage2.jpg", title: "Libro intervenido 2", description: "Segunda página de un libro intervenido usando la técnica de collage y dibujo a rotulador. No se busca un resultado específico, sino se explora la fluidez del proceso, espontaneidad y la creatividad." },
    { src: "/mi-portafolio/imagenes/otros/collage3.jpg", title: "Libro intervenido 3", description: "Tercera página de un libro intervenido usando la técnica de collage y dibujo a rotulador. No se busca un resultado específico, sino se explora la fluidez del proceso, espontaneidad y la creatividad." },
    { src: "/mi-portafolio/imagenes/otros/collage4.jpg", title: "Libro intervenido 4", description: "Cuarta página de un libro intervenido usando la técnica de collage y dibujo a rotulador. No se busca un resultado específico, sino se explora la fluidez del proceso, espontaneidad y la creatividad." },
    { src: "/mi-portafolio/imagenes/otros/collage5.jpg", title: "Libro intervenido 5", description: "Quinta página de un libro intervenido usando la técnica de collage y dibujo a rotulador. No se busca un resultado específico, sino se explora la fluidez del proceso, espontaneidad y la creatividad." },
    { src: "/mi-portafolio/imagenes/otros/collage6.jpg", title: "Libro intervenido 6", description: "Sexta página de un libro intervenido usando la técnica de collage y dibujo a rotulador. No se busca un resultado específico, sino se explora la fluidez del proceso, espontaneidad y la creatividad." },
    { src: "/mi-portafolio/imagenes/otros/collage7.jpg", title: "Libro intervenido 7", description: "Séptima página de un libro intervenido usando la técnica de collage y dibujo a rotulador. No se busca un resultado específico, sino se explora la fluidez del proceso, espontaneidad y la creatividad." },
    { src: "/mi-portafolio/imagenes/otros/cordero.jpg", title: "Inocencia quebrada", description: "Dibujo A3 que hice a rotulador de un cordero sentado en una flor sangrando." },
    { src: "/mi-portafolio/imagenes/otros/estatua.jpg", title: "Estatua", description: "Dibujo A5 que hice a rotulador de una estatua con diversos elementos alrededor." },
   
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
      >Porfolio variado: Collage y dibujo tradicional</h1>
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

export default Otros;
