import { useTheme } from "../hooks/useTheme";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="conteiner flex h-12 justify-start items-center text-white bg-green-800 dark:bg-gray-800 dark:text-shadow-amber-50">
      <div className="w-1/5">
        <h2 className=" pl-8 text-2xl">DevConnect</h2>
      </div>
      <div className="p-8 w-3/5 text-2xl">
        <a className="p-4" href="">
          Home
        </a>
        <a className="p-4" href="">
          Bloq
        </a>
        <a className="p-4" href="">
          About
        </a>
      </div>
      <div className="w-1/5 flex justify-items-end">
        <button
          className="text-xl  p-4 rounded-b-md bg-blue-300 dark:bg-amber-900"
          onClick={toggleTheme}
        >
          {theme === "dark" ? "light" : "dark"}
        </button>

        <button className="bg-white text-xl text-black p-4">Login</button>
      </div>
    </div>
  );
}
