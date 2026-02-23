import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 dark:bg-blue-900 p-4 text-white flex justify-between items-center shadow-lg">
      <h1 className="text-xl font-bold italic">Optimización de Imágenes</h1>
      <div className="flex items-center">
        <Link className="mr-4 hover:text-blue-200 transition-colors" to="/">Inicio</Link>
        <Link className="mr-4 hover:text-blue-200 transition-colors" to="/ejercicio1">Ejercicio 1</Link>
        <Link className="mr-4 hover:text-blue-200 transition-colors" to="/ejercicio2">Ejercicio 2</Link>
        <Link className="mr-4 hover:text-blue-200 transition-colors" to="/ejercicio3">Ejercicio 3</Link>
        <Link className="mr-4 hover:text-blue-200 transition-colors" to="/ejercicio4">Ejercicio 4</Link>
        <Link className="mr-4 hover:text-blue-200 transition-colors" to="/ejercicio5">Ejercicio 5</Link>
        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Navbar;
