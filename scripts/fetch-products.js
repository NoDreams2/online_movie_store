const fs = require("fs");
const path = require("path");
require("dotenv").config();

const API_KEY = process.env.KINOPOISK_API_KEY;
const BASE_URL = "https://kinopoiskapiunofficial.tech/api";

console.log("🚀 Начинаем загрузку данных из API Кинопоиска...\n");

if (!API_KEY) {
  console.error("❌ Ошибка: KINOPOISK_API_KEY не найден в .env");
  console.error("Добавьте в .env: KINOPOISK_API_KEY=ваш_ключ");
  process.exit(1);
}

async function fetchMovies(url, maxItems = 20) {
  try {
    console.log(`  Загрузка: ${url}`);
    const response = await fetch(url, {
      headers: { "X-API-KEY": API_KEY },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const items = data.items || [];
    return items.slice(0, maxItems);
  } catch (err) {
    console.error(`  ❌ Ошибка: ${err.message}`);
    return [];
  }
}

async function saveToJSON() {
  const allMovies = [];

  // 1. Фильмы (20 штук)
  console.log("🎬 Загружаем фильмы...");
  const films = await fetchMovies(
    `${BASE_URL}/v2.2/films?type=FILM&page=1`,
    20,
  );
  allMovies.push(...films);
  console.log(`   ✅ Добавлено ${films.length} фильмов\n`);

  // 2. Сериалы (20 штук)
  console.log("📺 Загружаем сериалы...");
  const serials = await fetchMovies(
    `${BASE_URL}/v2.2/films?type=TV_SERIES&page=1`,
    20,
  );
  allMovies.push(...serials);
  console.log(`   ✅ Добавлено ${serials.length} сериалов\n`);

  // 3. Мультфильмы (20 штук)
  console.log("🎨 Загружаем мультфильмы...");
  const cartoons = await fetchMovies(
    `${BASE_URL}/v2.2/films?type=FILM&genres=18&page=1`,
    20,
  );
  allMovies.push(...cartoons);
  console.log(`   ✅ Добавлено ${cartoons.length} мультфильмов\n`);

  // Удаляем дубликаты по kinopoiskId
  console.log("🔄 Удаляем дубликаты...");
  const unique = [
    ...new Map(allMovies.map((m) => [m.kinopoiskId, m])).values(),
  ];
  console.log(`   ✅ Было ${allMovies.length}, осталось ${unique.length}\n`);

  // Форматируем данные
  console.log("📝 Форматируем данные...");
  const formatted = unique.map((m) => ({
    id: m.kinopoiskId,
    name: m.nameRu || m.nameEn || "Без названия",
    originalName: m.nameEn || "",
    year: m.year || 0,
    price: 1000,
    poster:
      m.posterUrlPreview ||
      "https://via.placeholder.com/300x450?text=No+Poster",
    description: m.description || m.shortDescription || "Описание отсутствует",
    shortDescription: m.shortDescription || "",
    rating: m.ratingKinopoisk || 0,
    category:
      m.type === "TV_SERIES"
        ? "serials"
        : m.genres?.some((g) => g.genre === "мультфильм")
          ? "cartoons"
          : "films",
    genres: m.genres?.map((g) => g.genre) || [],
  }));

  // Сохраняем в файл
  const outputPath = path.join(__dirname, "../data/products.json");
  fs.writeFileSync(outputPath, JSON.stringify(formatted, null, 2));

  console.log("\n✅ ГОТОВО!");
  console.log(`📁 Файл сохранён: ${outputPath}`);
  console.log(`📊 Всего фильмов: ${formatted.length}`);
  console.log("\n📊 Статистика по категориям:");
  console.log(
    `   🎬 Фильмы: ${formatted.filter((p) => p.category === "films").length}`,
  );
  console.log(
    `   📺 Сериалы: ${formatted.filter((p) => p.category === "serials").length}`,
  );
  console.log(
    `   🎨 Мультфильмы: ${formatted.filter((p) => p.category === "cartoons").length}`,
  );
}

saveToJSON();
