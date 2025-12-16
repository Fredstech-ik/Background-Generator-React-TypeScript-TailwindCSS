import { useState } from "react";
import { FaSun, FaMoon, FaCopy, FaRandom } from "react-icons/fa";

export default function App() {
  // State for colors
  const [color1, setColor1] = useState<string>("#ff6b6b");
  const [color2, setcolor2] = useState<string>("#5f27cd");

  //Dark mode state
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Copy feedback
  const [copied, setCopied] = useState<boolean>(false);

  // Generate random hex color
  const generateRandomColor = (): string => {
    const hex = Math.floor(Math.random() * 16777215).toString(16);
    return `#${hex.padStart(6, "0")}`;
  };

  // Generate random gradient
  const handleGenerate = (): void => {
    setColor1(generateRandomColor());
    setcolor2(generateRandomColor());
  };

  // Copy Gradient CSS
  const handleCopy = async (): Promise<void> => {
    const css = `background: linear-gradient(to right, ${color1}, ${color2})`;
    await navigator.clipboard.writeText(css);
    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      } flex flex-col items-center justify-center p-4`}
    >
      {/* Dark Mode Toggle */}
      <button
        aria-label="Toggle Dark Mode"
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-4 right-4 p-3 rounded-full bg-indigo-500 text-white hover:bg-indigo-600 transition"
      >
        {darkMode ? <FaSun /> : <FaMoon />}
      </button>

      <h1 className="text-3xl font-bold mb-6 ">Background Generator</h1>

      {/* Preview */}
      <div
        className={`w-full mt-10 max-w-md h-58 rounded-lg shadow-lg transition-all duration-500 mb-6 ${darkMode ? "bg-gray-100" : "bg-gray-900"}`}
        style={{
          background: `linear-gradient(to-right, ${color1},  ${color2})`,
          margin: `30px`,
          padding: `80px`,
        }}
      />

      {/* Controls */}
      <div className="w-full max-w-md space-y-4 mt-4">
        <div className="flex gaap-4">
          <input
            type="color"
            value={color1}
            onChange={(e) => setColor1(e.target.value)}
            className="w-full h-12 cursor-pointer rounded"
          />
          <input
            type="color"
            value={color2}
            onChange={(e) => setcolor2(e.target.value)}
            className="w-full h-12 cursor-pointer rounded"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleGenerate}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
          >
            <FaRandom /> Generate
          </button>

          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
          >
            <FaCopy /> Copy CSS
          </button>
        </div>

        {copied && (
          <p className="text-green-500 text-center animate-pulse">
            Copied to clipboard
          </p>
        )}
      </div>
    </div>
  );
}
