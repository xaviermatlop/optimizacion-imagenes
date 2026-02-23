import { useState } from "react";

const allQuestions = [
  {
    question: "¿Cuál es el formato más eficiente para imágenes en la web?",
    options: ["JPEG", "PNG", "WebP", "AVIF"],
    answer: "AVIF",
  },
  {
    question: "¿Qué herramienta permite diseñar interfaces web?",
    options: ["Photoshop", "Figma", "GIMP"],
    answer: "Figma",
  },
  {
    question: "¿Qué hace Lazy Loading?",
    options: ["Carga todas las imágenes de inmediato", "Carga imágenes solo cuando son visibles", "Reduce la calidad de las imágenes"],
    answer: "Carga imágenes solo cuando son visibles",
  },
  {
    question: "¿Qué API permite manipular imágenes en un canvas?",
    options: ["WebGL", "Canvas API", "Intersection Observer"],
    answer: "Canvas API",
  },
  {
    question: "¿Qué formato es ideal para exportar iconos desde Figma?",
    options: ["JPEG", "PNG", "SVG"],
    answer: "SVG",
  },
  {
    question: "¿Qué tipo de compresión usa JPEG?",
    options: ["Sin pérdida", "Con pérdida", "Vectorial"],
    answer: "Con pérdida",
  },
  {
    question: "¿Qué API de JavaScript se usa para Lazy Loading?",
    options: ["Fetch API", "Intersection Observer", "Canvas API"],
    answer: "Intersection Observer",
  },
  {
    question: "¿Cuál de estos métodos obtiene los datos de píxeles en Canvas?",
    options: ["getContext()", "getImageData()", "setTimeout()"],
    answer: "getImageData()",
  },
  {
    question: "¿Qué plugin permite exportar código JSX desde Figma?",
    options: ["Tailwind CSS for Figma", "Anima for Figma", "SVG Export"],
    answer: "Anima for Figma",
  },
  {
    question: "¿Cuál es el atributo HTML5 nativo para Lazy Loading?",
    options: ['async="true"', 'defer="lazy"', 'loading="lazy"'],
    answer: 'loading="lazy"',
  },
];

// Mezclar preguntas de manera aleatoria
const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const Test = () => {
  const [questions] = useState(() => shuffleArray(allQuestions));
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
      <h2 className="text-2xl font-bold mb-4">Test Final</h2>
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

export default Test;
