import { NavLink } from "react-router";
import { Button } from "@/components/ui/button";
import "./estilus.css";

export const Domus = () => {
  return (
    <div className="h-screen text-white font-sans text-center flex flex-col items-center justify-start gap-8 pt-20 md:pt-28">

      <img
        className="fixed top-0 left-0 w-full h-full object-cover opacity-40 -z-10"
        src="/imagenes/retal.jpeg"
        alt=""
      />

      <h1
        className="text-pink-300 pb-3 md:pb-5 z-10 text-center"
        style={{ fontFamily: '"Pinyon Script", cursive', fontSize: "13vw" }}
      >
        Portfolio
      </h1>

      <p className="text-lg md:text-2xl text-pink-300">
        Portfolio digital de Lucia Lanchazo Sánchez, ilustradora y artista visual.
      </p>

      <div className="z-10">
        <Button
          variant="default"
          className="bg-[rgb(237,112,172)] md:py-5 md:px-6 md:text-lg hover:bg-[rgb(207,91,147)] transition-all"
        >
          <NavLink to="/porfolio">Portfolio</NavLink>
        </Button>
      </div>

    </div>
  );
};

