import { crearApp } from "./app.js";

const PORT = Number(process.env.PORT) || 3000;
const app = crearApp();

app.listen(PORT, () => {
  console.log(`API de LokiraStore corriendo en http://localhost:${PORT}`);
});
