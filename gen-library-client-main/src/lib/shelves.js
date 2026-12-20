import manga from "../assets/optimized/shelf-manga.webp";
import sciFi from "../assets/optimized/shelf-scifi.webp";
import history from "../assets/optimized/shelf-history.webp";
import mystery from "../assets/optimized/shelf-mystery.webp";

export const SHELVES = [
  { slug: "manga", api: "manga", title: "Manga and comics", text: "Long-running series and the heroes who carry them.", image: manga },
  { slug: "sci-fi", api: "sciFi", title: "Sci-fi and fantasy", text: "Desert planets, cyberspace and galaxy-wide empires.", image: sciFi },
  { slug: "history", api: "history", title: "History", text: "War, myth and daily life, told by people close to it.", image: history },
  { slug: "mystery", api: "mystery", title: "Mystery and classics", text: "Secrets, scandal and narrators you shouldn't trust.", image: mystery },
];
