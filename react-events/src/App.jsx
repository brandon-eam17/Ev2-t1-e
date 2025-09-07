import { useState } from "react";

export default function App() {
  
  const [contador, setContador] = useState(0);
  const [texto, setTexto] = useState("");
  const [color, setColor] = useState("black");
  const [hover, setHover] = useState(false);
  const [mensaje, setMensaje] = useState("");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-100 text-lg">
      <h1 className="text-2xl font-bold">App de Eventos en React</h1>

      {/* 1. Evento onClick */}
      <button
        onClick={() => setContador(contador + 1)}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600"
      >
        Clicks: {contador}
      </button>

      {/* 2. Evento onChange */}
      <input
        type="text"
        placeholder="Escribe algo..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        className="px-3 py-2 border rounded-lg shadow-sm"
      />
      <p>Texto ingresado: {texto}</p>

      {/* 3. Evento onMouseEnter y onMouseLeave */}
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="px-6 py-4 bg-yellow-200 rounded-lg shadow-md cursor-pointer"
      >
        {hover ? "NO ME TOQUES!!!" : "Hola mouse"}
      </div>

      {/* 4. Evento onDoubleClick */}
      <p
        onDoubleClick={() =>
          setColor(color === "black" ? "red" : "black")
        }
        style={{ color }}
        className="cursor-pointer font-semibold"
      >
        Doble click para cambiar color
      </p>

      {/* 5. Evento onSubmit */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setMensaje("Formulario enviado ✅");
        }}
        className="flex flex-col gap-2 items-center"
      >
        <input
          type="text"
          placeholder="Tu nombre"
          className="px-3 py-2 border rounded-lg"
          required
        />
        <button
          type="submit"
          className="px-4 py-2 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600"
        >
          Enviar
        </button>
      </form>
      <p>{mensaje}</p>
    </div>
  );
}
