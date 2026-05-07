export type ProjectImage = {
  src: string;
  fileName: string;
  originalPath: string;
};

export type PortfolioProject = {
  id: string;
  title: string;
  folderName: string;
  description: string;
  cover: string;
  images: ProjectImage[];
};

const imageModules = import.meta.glob<string>(
  "../../assets/**/*.{png,jpg,jpeg,webp,avif}",
  {
    eager: true,
    import: "default",
    query: "?url"
  }
) as Record<string, string>;

const descriptions: Record<string, string> = {
  "мессенджер":
    "Интерфейс коммуникационного продукта с акцентом на скорость, чистые состояния и удобную навигацию между диалогами.",
  "магазин обуви":
    "E-commerce витрина с визуальным фокусом на карточки товара, каталог и аккуратный покупательский сценарий.",
  "документооборот автоматизация":
    "Рабочий продукт для процессов, документов и автоматизации, где важны структура, контроль и понятная операционная логика.",
  "тг бот с ai":
    "AI-бот с прикладным сценарием, быстрыми ответами и простой точкой входа для пользователя.",
  "тг бот с интересной логикой":
    "Telegram-бот с нестандартной логикой взаимодействия и продуманными сценариями внутри чата."
};

const normalizeText = (value: string) =>
  value
    .normalize("NFC")
    .trim()
    .replace(/[+_]+/g, " ")
    .replace(/\s+/g, " ");

const descriptionKey = (value: string) => normalizeText(value).toLowerCase();

const createId = (folderName: string) =>
  encodeURIComponent(normalizeText(folderName).toLowerCase().replace(/\s+/g, "-"));

const getPathParts = (path: string) => {
  const normalized = path.replaceAll("\\", "/");
  const [, afterAssets = ""] = normalized.split("/assets/");
  const [folderName = "Project", ...fileParts] = afterAssets.split("/");

  return {
    folderName,
    fileName: fileParts.join("/")
  };
};

const isPreview = (image: ProjectImage) => /^preview\.(webp|png)$/i.test(image.fileName);

const groupedImages = Object.entries(imageModules).reduce<Record<string, ProjectImage[]>>(
  (acc, [originalPath, src]) => {
    const { folderName, fileName } = getPathParts(originalPath);

    if (!fileName) {
      return acc;
    }

    acc[folderName] ??= [];
    acc[folderName].push({ src, fileName, originalPath });

    return acc;
  },
  {}
);

export const projects: PortfolioProject[] = Object.entries(groupedImages)
  .map(([folderName, images]) => {
    const sortedImages = images.sort((a, b) =>
      a.fileName.localeCompare(b.fileName, "ru", { numeric: true })
    );
    const preview = sortedImages.find(isPreview);
    const title = normalizeText(folderName);

    return {
      id: createId(folderName),
      title,
      folderName,
      description: descriptions[descriptionKey(folderName)] ?? "",
      cover: preview?.src ?? sortedImages[0]?.src ?? "",
      images: sortedImages
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title, "ru", { numeric: true }));
