import { useState } from "react";

const questions = [
  {
    question: "¿Cuál de estos formatos soporta transparencia?",
    options: ["JPEG", "PNG", "WebP", "AVIF"],
    answer: "PNG",
  },
  {
    question: "¿Qué formato es más eficiente en la web?",
    options: ["PNG", "JPEG", "WebP", "AVIF"],
    answer: "AVIF",
  },
  {
    question: "¿Qué tipo de compresión usa JPEG?",
    options: ["Sin pérdida", "Con pérdida", "Vectorial", "Ninguna"],
    answer: "Con pérdida",
  },
  {
    question: "¿Qué formato es ideal para íconos escalables?",
    options: ["JPEG", "PNG", "SVG", "AVIF"],
    answer: "SVG",
  },
  {
    question: "¿Qué formato NO soporta transparencia?",
    options: ["PNG", "WebP", "AVIF", "JPEG"],
    answer: "JPEG",
  },
  {
    question: "¿Cuál es la ventaja principal de WebP sobre JPEG?",
    options: ["Solo soporta blanco y negro", "Mejor compresión con calidad similar", "Solo funciona en Firefox", "No permite animaciones"],
    answer: "Mejor compresión con calidad similar",
  },
  {
    question: "¿Qué significa compresión sin pérdida?",
    options: ["La imagen se destruye al comprimir", "Se eliminan píxeles aleatoriamente", "Se puede recuperar la imagen original exacta", "La imagen pierde color"],
    answer: "Se puede recuperar la imagen original exacta",
  },
  {
    question: "¿Qué herramienta online permite convertir y comparar formatos de imagen?",
    options: ["Figma", "Squoosh", "Photoshop", "Visual Studio Code"],
    answer: "Squoosh",
  },
  {
    question: "¿Cuál es el principal uso del formato PNG?",
    options: ["Vídeos de alta calidad", "Imágenes con transparencia y calidad sin pérdida", "Archivos de audio", "Documentos de texto"],
    answer: "Imágenes con transparencia y calidad sin pérdida",
  },
  {
    question: "¿Qué atributo HTML5 permite lazy loading nativo en imágenes?",
    options: ['defer="lazy"', 'load="lazy"', 'loading="lazy"', 'async="lazy"'],
    answer: 'loading="lazy"',
  },
];

const TestEjercicio1 = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>(Array(questions.length).fill(""));

  const handleSelect = (index: number, option: string) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[index] = option;
    setSelectedAnswers(newAnswers);
  };

  const checkAnswers = () => {
    const correct = selectedAnswers.filter((ans, i) => ans === questions[i].answer).length;
    alert(`Has respondido correctamente ${correct} de ${questions.length}`);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Test de Conocimientos</h2>
      {questions.map((q, i) => (
        <div key={i} className="mb-4">
          <p className="font-semibold">{q.question}</p>
          {q.options.map((opt) => (
            <button
              key={opt}
              className={`mr-2 px-4 py-2 mt-2 rounded ${
                selectedAnswers[i] === opt ? "bg-blue-500 text-white" : "bg-gray-300"
              }`}
              onClick={() => handleSelect(i, opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      ))}
      <button onClick={checkAnswers} className="bg-green-500 text-white px-6 py-2 mt-4 rounded">
        Verificar respuestas
      </button>
    </div>
  );
};

export default TestEjercicio1;
