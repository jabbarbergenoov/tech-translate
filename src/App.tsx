import { useState } from "react";
import axios from "axios";

function App() {
  const [sourceLang, setSourceLang] = useState("auto");
  const [targetLang, setTargetLang] = useState("ru");
  const [text, setText] = useState("");
  const [translation, setTranslation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTranslate = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `https://lingva.ml/api/v1/${sourceLang}/${targetLang}/${encodeURIComponent(
          text
        )}`
      );
      setTranslation(response.data.translation);
    } catch (err) {
      setError("Ошибка при переводе. Попробуйте снова.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang === "auto" ? "en" : sourceLang);
    setText(translation);
    setTranslation(text);
  };

  const languages = [
    { code: "auto", name: "Автоопределение" },
    { code: "af", name: "Африкаанс" },
    { code: "sq", name: "Албанский" },
    { code: "am", name: "Амхарский" },
    { code: "ar", name: "Арабский" },
    { code: "hy", name: "Армянский" },
    { code: "az", name: "Азербайджанский" },
    { code: "eu", name: "Баскский" },
    { code: "be", name: "Белорусский" },
    { code: "bn", name: "Бенгальский" },
    { code: "bs", name: "Боснийский" },
    { code: "bg", name: "Болгарский" },
    { code: "ca", name: "Каталанский" },
    { code: "ceb", name: "Себуанский" },
    { code: "ny", name: "Чичева" },
    { code: "zh", name: "Китайский (упрощенный)" },
    { code: "zh-TW", name: "Китайский (традиционный)" },
    { code: "co", name: "Корсиканский" },
    { code: "hr", name: "Хорватский" },
    { code: "cs", name: "Чешский" },
    { code: "da", name: "Датский" },
    { code: "nl", name: "Голландский" },
    { code: "en", name: "Английский" },
    { code: "eo", name: "Эсперанто" },
    { code: "et", name: "Эстонский" },
    { code: "tl", name: "Филиппинский" },
    { code: "fi", name: "Финский" },
    { code: "fr", name: "Французский" },
    { code: "fy", name: "Фризский" },
    { code: "gl", name: "Галисийский" },
    { code: "ka", name: "Грузинский" },
    { code: "de", name: "Немецкий" },
    { code: "el", name: "Греческий" },
    { code: "gu", name: "Гуджарати" },
    { code: "ht", name: "Гаитянский креольский" },
    { code: "ha", name: "Хауса" },
    { code: "haw", name: "Гавайский" },
    { code: "he", name: "Иврит" },
    { code: "hi", name: "Хинди" },
    { code: "hmn", name: "Хмонг" },
    { code: "hu", name: "Венгерский" },
    { code: "is", name: "Исландский" },
    { code: "ig", name: "Игбо" },
    { code: "id", name: "Индонезийский" },
    { code: "ga", name: "Ирландский" },
    { code: "it", name: "Итальянский" },
    { code: "ja", name: "Японский" },
    { code: "jw", name: "Яванский" },
    { code: "kn", name: "Каннада" },
    { code: "kk", name: "Казахский" },
    { code: "km", name: "Кхмерский" },
    { code: "rw", name: "Киньяруанда" },
    { code: "ko", name: "Корейский" },
    { code: "ku", name: "Курдский (курманджи)" },
    { code: "ky", name: "Киргизский" },
    { code: "lo", name: "Лаосский" },
    { code: "la", name: "Латинский" },
    { code: "lv", name: "Латышский" },
    { code: "lt", name: "Литовский" },
    { code: "lb", name: "Люксембургский" },
    { code: "mk", name: "Македонский" },
    { code: "mg", name: "Малагасийский" },
    { code: "ms", name: "Малайский" },
    { code: "ml", name: "Малаялам" },
    { code: "mt", name: "Мальтийский" },
    { code: "mi", name: "Маори" },
    { code: "mr", name: "Маратхи" },
    { code: "mn", name: "Монгольский" },
    { code: "my", name: "Бирманский" },
    { code: "ne", name: "Непальский" },
    { code: "no", name: "Норвежский" },
    { code: "or", name: "Ория" },
    { code: "ps", name: "Пушту" },
    { code: "fa", name: "Персидский" },
    { code: "pl", name: "Польский" },
    { code: "pt", name: "Португальский" },
    { code: "pa", name: "Пенджаби" },
    { code: "ro", name: "Румынский" },
    { code: "ru", name: "Русский" },
    { code: "sm", name: "Самоанский" },
    { code: "gd", name: "Шотландский (гэльский)" },
    { code: "sr", name: "Сербский" },
    { code: "st", name: "Сесото" },
    { code: "sn", name: "Шона" },
    { code: "sd", name: "Синдхи" },
    { code: "si", name: "Сингальский" },
    { code: "sk", name: "Словацкий" },
    { code: "sl", name: "Словенский" },
    { code: "so", name: "Сомали" },
    { code: "su", name: "Сунданский" },
    { code: "sw", name: "Суахили" },
    { code: "sv", name: "Шведский" },
    { code: "tg", name: "Таджикский" },
    { code: "ta", name: "Тамильский" },
    { code: "tt", name: "Татарский" },
    { code: "te", name: "Телугу" },
    { code: "th", name: "Тайский" },
    { code: "tr", name: "Турецкий" },
    { code: "tk", name: "Туркменский" },
    { code: "uk", name: "Украинский" },
    { code: "ur", name: "Урду" },
    { code: "ug", name: "Уйгурский" },
    { code: "uz", name: "Узбекский" },
    { code: "vi", name: "Вьетнамский" },
    { code: "cy", name: "Валлийский" },
    { code: "xh", name: "Коса" },
    { code: "yi", name: "Идиш" },
    { code: "yo", name: "Йоруба" },
    { code: "zu", name: "Зулу" },
  ];

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-400 to-purple-500 p-4 md:p-6">
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 w-full max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-6 md:mb-8">
          Переводчик
        </h1>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          <div className="w-full md:w-2/5">
            <label
              htmlFor="source-lang"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Исходный язык:
            </label>
            <select
              id="source-lang"
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          <button
            className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-blue-600 transition mt-6 md:mt-0"
            onClick={handleSwapLanguages}
            title="Поменять языки местами"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
              />
            </svg>
          </button>

          <div className="w-full md:w-2/5">
            <label
              htmlFor="target-lang"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Целевой язык:
            </label>
            <select
              id="target-lang"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
              {languages
                .filter((lang) => lang.code !== "auto")
                .map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6 mb-6">
          <div className="relative w-full">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Введите текст для перевода..."
              //@ts-ignore
              rows="6"
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-none"
            />
            {text && (
              <button
                className="absolute top-3 right-3 bg-gray-200 text-gray-700 rounded-full w-7 h-7 flex items-center justify-center hover:bg-gray-300 transition"
                onClick={() => setText("")}
                title="Очистить"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>

          <div className="relative w-full">
            <textarea
              value={translation}
              readOnly
              placeholder="Перевод появится здесь..."
              //@ts-ignore
              rows="6"
              className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 resize-none"
            />
            {translation && (
              <button
                className="absolute top-3 right-3 bg-blue-100 text-blue-700 rounded-full w-7 h-7 flex items-center justify-center hover:bg-blue-200 transition"
                onClick={() => navigator.clipboard.writeText(translation)}
                title="Скопировать перевод"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        <button
          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleTranslate}
          disabled={loading || !text.trim()}
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Перевод...
            </span>
          ) : (
            "Перевести"
          )}
        </button>

        {error && (
          <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg text-center">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
