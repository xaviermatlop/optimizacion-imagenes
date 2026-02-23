import { useState } from "react";

const questions = [
  {
    question: "¿Qué formato es ideal para exportar iconos desde Figma?",
    options: ["JPEG", "PNG", "SVG"],
    answer: "SVG",
  },
  {
    question: "¿Qué plugin permite exportar código JSX desde Figma?",
    options: ["Tailwind CSS for Figma", "Anima for Figma", "SVG Export"],
    answer: "Anima for Figma",
  },
  {
    question: "¿Cuál es la ventaja principal de usar SVG en React?",
    options: [
      "Es el único formato que soporta colores",
      "Es escalable y se puede controlar con CSS y JS",
      "Solo funciona en Chrome",
    ],
    answer: "Es escalable y se puede controlar con CSS y JS",
  },
  {
    question: "¿Qué plugin de Figma convierte diseños a código Tailwind CSS?",
    options: ["Figma to Code", "Anima for Figma", "Tailwind CSS for Figma"],
    answer: "Tailwind CSS for Figma",
  },
  {
    question: "¿Qué formato se recomienda para imágenes estáticas exportadas de Figma?",
    options: ["SVG", "PNG o WebP", "BMP"],
    answer: "PNG o WebP",
  },
];

const TestEjercicio4 = () => {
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
      <h2 className="text-2xl font-bold mb-4">Test sobre Figma y React</h2>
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

export default TestEjercicio4;
