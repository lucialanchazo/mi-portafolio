import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

interface ImageData {
  src: string;
  title: string;
  description: string;
}

const Tatuajes = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);

  const images: ImageData[] = [
    { src: "/mi-portafolio/imagenes/tatus/conejillo 1.jpg", title: "Conejo saltando", description: "Tatuaje conejo saltando con puntillismo de arrastre y formas orgánicas." },
    { src: "/mi-portafolio/imagenes/tatus/conejillo 2.jpg", title: "Conejo", description: "Tatuaje conejo sentado con puntillismo de arrastre." },
    { src: "/mi-portafolio/imagenes/tatus/gatiño 1 r.jpg", title: "Medallón Ulises", description: "Tatuaje medallón con el gato bebé de mi abuela llamado Ulises." },
    { src: "/mi-portafolio/imagenes/tatus/lirio r.jpg", title: "Lily", description: "Tatuaje encargo de un lirio estilo más blackwork." },
    { src: "/mi-portafolio/imagenes/tatus/marco con flor r.jpg", title: "Marco con flores", description: "Tatuaje encargo de flores en marco ornamental." },
    { src: "/mi-portafolio/imagenes/tatus/nana.jpg", title: "Nana", description: "Tatuaje del anime Nana de Ai Yazawa." },
    { src: "/mi-portafolio/imagenes/tatus/tatu no surprises r.jpg", title: "No alarm and no surprises", description: "Tatuaje encargo de una casa abandonada con la frase No alarm No surprises haciendo referencia a la canción No surprises de Radiohead." },
    { src: "/mi-portafolio/imagenes/tatus/yuno.jpg r.jpg", title: "Yuno Gasai", description: "Tatuaje de Yuno Gasai del anime Mirai Nikki con un poco de cibersigilismo." },
    { src: "/mi-portafolio/imagenes/tatus/tatu libélula clarito r.jpg", title: "Libélula", description: "Tatuaje encargo de libélula con estilo puntillismo de arrastre." },
    { src: "/mi-portafolio/imagenes/tatus/escarabajo.jpg", title: "Escarabajo", description: "Tatuaje encargo de un escarabajo." },
    { src: "/mi-portafolio/imagenes/tatus/sol tatu r.jpg", title: "Sol cibersigilismo", description: "Tatuaje encargo de un sol estilo cibersigilismo." },
    { src: "/mi-portafolio/imagenes/tatus/flores lalita r.jpg", title: "Lycoris Radiata", description: "Tatuaje encargo de unas flores Lycoris Radiata o lirio araña a color." },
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
      >Porfolio de tatuajes</h1>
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

export default Tatuajes;
