import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

interface ImageData {
  src: string;
  title: string;
}

const Accesorios = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);

  const images: ImageData[] = [
    { src: "/mi-portafolio/imagenes/charms/charm1.jpg", title: "Llavero 1" },
    { src: "/mi-portafolio/imagenes/charms/charm2.jpg", title: "Llavero 2" },
    { src: "/mi-portafolio/imagenes/charms/charm3.jpg", title: "Llavero 3"},
    { src: "/mi-portafolio/imagenes/charms/charm4.JPG", title: "Llavero 4" },
    { src: "/mi-portafolio/imagenes/charms/charm5.JPG", title: "Llavero 5" },
    { src: "/mi-portafolio/imagenes/charms/charm6.jpg", title: "Llavero 6" },
    { src: "/mi-portafolio/imagenes/charms/charm7.jpg", title: "Llavero 7" },
    { src: "/mi-portafolio/imagenes/charms/charm8.jpg", title: "Llavero 8" },
    { src: "/mi-portafolio/imagenes/charms/charm9.jpg", title: "Llavero 9" },
    { src: "/mi-portafolio/imagenes/charms/charm10.jpg", title: "Llaveros 10" },
    { src: "/mi-portafolio/imagenes/charms/collar1.jpg", title: "Collar 1" },
    { src: "/mi-portafolio/imagenes/charms/collar2.jpg", title: "Collar 2" },
    { src: "/mi-portafolio/imagenes/charms/collar3.jpg", title: "Collar 3" },
    { src: "/mi-portafolio/imagenes/charms/collar4.jpg", title: "Collar 4" },
    { src: "/mi-portafolio/imagenes/charms/libro1.jpg", title: "Marcapáginas" },
    { src: "/mi-portafolio/imagenes/charms/pendientes.jpg", title: "Pendientes" },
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
      >Porfolio de accesorios</h1>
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
            <img src={selectedImage.src} className="max-w-full max-h-[70vh] object-contain mx-auto rounded" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Accesorios;
