# 🎵 Spotify Clone — Progetto Finale

Web app di streaming musicale ispirata a Spotify, costruita con **React + Vite**.
I dati (brani, artisti, album, playlist e classifiche) arrivano in tempo reale
dall'**API pubblica di Deezer**. L'app permette di sfogliare sezioni musicali,
cercare contenuti, salvare i preferiti e ascoltare l'anteprima dei brani.

---

## ✨ Funzionalità

- **Home** con sezioni tematiche (artista in evidenza, Musica Italiana, Pop, Rock, Jazz)
  caricate dinamicamente da Deezer.
- **Ricerca** globale su brani, artisti e album con pagina risultati dedicata.
- **Player audio** in basso fisso: riproduce l'anteprima di 30s del brano, con
  play/pausa, copertina rotante e chiusura.
- **Preferiti**: aggiungi/rimuovi brani con il cuoricino, gestiti tramite Redux e
  visibili nell'accordion della sidebar.
- **Layout responsive**: carosello (Swiper) su desktop, griglia Bootstrap su mobile,
  sidebar nascosta e barra di ricerca compatta sugli schermi piccoli.
- **Effetti grafici avanzati**: sfondo shader animato e logo/testo con effetto
  "liquid metal" (vedi [Librerie e conoscenze](#-librerie-e-conoscenze)).

---

## 🛠️ Stack tecnologico

| Ambito | Tecnologia |
|---|---|
| Build tool | Vite 8 |
| UI | React 19 |
| Routing | React Router DOM 7 |
| State management | Redux Toolkit + React Redux |
| Stili / layout | Bootstrap 5 + React-Bootstrap |
| Caroselli | Swiper |
| Grafica shader | @shadergradient/react, @paper-design/shaders-react (+ three.js / @react-three/fiber) |
| Linter | Oxlint |
| Dati | API pubblica Deezer |

---

## 📋 Requisiti

- **Node.js ≥ 20.19** (Vite 8 non funziona con versioni più vecchie). Consigliato Node 22+.
- npm (incluso con Node).
- Connessione a internet (l'app chiama l'API di Deezer).

Verifica la versione installata:

```bash
node -v
```

---

## 🚀 Installazione e avvio

```bash
# 1. Clona il repository
git clone <url-del-repo>
cd progetto-finale

# 2. Installa le dipendenze
npm install

# 3. Avvia il server di sviluppo
npm run dev
```

Apri il browser su **http://localhost:5173**.

> ⚠️ **Importante — usare sempre `npm run dev`.**
> Le chiamate a Deezer passano attraverso un **proxy configurato nel dev server di Vite**
> (Deezer non invia gli header CORS, quindi il browser non può chiamarla direttamente).
> Il comando `npm run preview` **non** ha questo proxy: la build servita in preview
> restituirebbe errori 404 sulle chiamate `/api/deezer/...` e l'app apparirebbe vuota.
> Per l'uso e la valutazione avviare il progetto con `npm run dev`.

### Script disponibili

| Comando | Descrizione |
|---|---|
| `npm run dev` | Avvia il server di sviluppo con HMR e proxy Deezer |
| `npm run build` | Genera la build di produzione nella cartella `dist/` |
| `npm run preview` | Serve la build (⚠️ senza proxy Deezer, vedi nota sopra) |
| `npm run lint` | Esegue Oxlint sul codice |

---

## 📂 Struttura del progetto

```
progetto-finale/
├── public/                 # asset statici (logo, favicon, icone)
├── src/
│   ├── Components/          # componenti React
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx      # logo + ricerca + preferiti + accedi
│   │   ├── Home.jsx         # sezioni della home
│   │   ├── Sezione.jsx      # carosello/griglia riutilizzabile
│   │   ├── Copertina.jsx    # schede brano / artista / album + cuoricino
│   │   ├── Risultati.jsx    # pagina risultati ricerca
│   │   ├── Search.jsx
│   │   ├── Player.jsx       # player audio fisso
│   │   ├── Preferiti.jsx
│   │   ├── Sfondo.jsx       # sfondo shader animato
│   │   ├── Logo.jsx         # logo con effetto liquid metal
│   │   ├── LiquidText.jsx   # testo con effetto liquid metal
│   │   └── Spinner.jsx
│   ├── store/              # Redux Toolkit
│   │   ├── index.js         # configurazione dello store
│   │   ├── playerSlice.js   # brano attualmente in riproduzione
│   │   ├── preferitiSlice.js# lista dei preferiti
│   │   └── brano.js         # normalizza i dati Deezer
│   ├── hooks.js            # useDeezer, useMediaQuery
│   ├── gradiente.js        # parametri dello sfondo shader
│   ├── App.jsx             # layout + routing
│   └── main.jsx            # entry point (Provider + Router)
├── vite.config.js         # config Vite + proxy Deezer
└── package.json
```

---

## 🔌 Come funziona: esempi di codice

### 1. Proxy verso l'API Deezer (`vite.config.js`)

Deezer non espone gli header CORS, quindi il browser non può chiamarla direttamente.
Vite inoltra al posto suo tutte le richieste che iniziano con `/api/deezer`:

```js
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/deezer': {
        target: 'https://api.deezer.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/deezer/, ''),
      },
    },
  },
})
```

Così nel codice basta scrivere `/api/deezer/chart/132/tracks` e Vite lo trasforma in
`https://api.deezer.com/chart/132/tracks`.

### 2. Hook per il fetch dei dati (`src/hooks.js`)

Un custom hook riutilizzabile che gestisce caricamento, errori e annullamento della
richiesta (con `AbortController`) quando l'URL cambia:

```js
export function useDeezer(url) {
  const [dati, setDati] = useState([])
  const [errore, setErrore] = useState(null)
  const [caricamento, setCaricamento] = useState(Boolean(url))

  useEffect(() => {
    if (!url) return
    const controller = new AbortController()
    setCaricamento(true)
    async function carica() {
      try {
        const resp = await fetch(url, { signal: controller.signal })
        if (!resp.ok) throw new Error("Errore " + resp.status)
        const json = await resp.json()
        setDati(json.data)
      } catch (err) {
        if (err.name !== "AbortError") setErrore(err.message)
      } finally {
        if (!controller.signal.aborted) setCaricamento(false)
      }
    }
    carica()
    return () => controller.abort()
  }, [url])

  return { dati, errore, caricamento }
}
```

### 3. Gestione dello stato con Redux Toolkit (`src/store/preferitiSlice.js`)

I preferiti e il brano in riproduzione sono globali, quindi gestiti con Redux Toolkit:

```js
const preferitiSlice = createSlice({
  name: "preferiti",
  initialState: [],
  reducers: {
    togglePreferito(state, action) {
      const brano = action.payload
      const i = state.findIndex((p) => p.id === brano.id)
      if (i === -1) state.push(essenziale(brano))  // aggiunge
      else state.splice(i, 1)                       // rimuove
    },
  },
})
```

Nel componente si legge e si aggiorna lo stato con gli hook di React Redux:

```js
const preferito = useSelector((state) =>
  state.preferiti.some((p) => p.id === brano.id),
)
const dispatch = useDispatch()
// ...
<button onClick={() => dispatch(togglePreferito(brano))}>♥</button>
```

---

## 📚 Librerie e conoscenze

### Swiper — caroselli responsive

Su schermi larghi (≥ 992px) le sezioni scorrono come **carosello** con navigazione e
autoplay; sotto quella soglia si passa a una griglia Bootstrap. La scelta è fatta con
l'hook `useMediaQuery`.

```jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

<Swiper
  modules={[Navigation, Autoplay]}
  navigation
  loop
  autoplay={{ delay: 3000, disableOnInteraction: false }}
  slidesPerView={4}
  spaceBetween={12}
>
  {elementi.map((el) => (
    <SwiperSlide key={el.id}>
      <CopertinaBrano elemento={el} />
    </SwiperSlide>
  ))}
</Swiper>
```

📖 Docs: https://swiperjs.com/

### Bootstrap 5 + React-Bootstrap — layout e componenti

Tutto il layout usa la griglia Bootstrap (`Container`, `Row`, `Col`) e le utility class
(`d-flex`, `text-light`, `d-none d-md-block`, ecc.). Alcuni componenti pronti arrivano da
React-Bootstrap (es. l'`Accordion` dei preferiti).

```jsx
import { Container, Row, Col } from "react-bootstrap";

<Container fluid className="p-0">
  <Row className="g-0">
    <Col md={3} className="d-none d-md-block bg-dark">
      <Sidebar />
    </Col>
    <Col xs={12} md={9}>
      <Header />
    </Col>
  </Row>
</Container>
```

Bootstrap viene importato in `main.jsx` con `import 'bootstrap/dist/css/bootstrap.min.css'`.

📖 Docs: https://getbootstrap.com/ · https://react-bootstrap.netlify.app/

### Repo GitHub #1 — ShaderGradient (sfondo animato)

Lo sfondo animato della home è realizzato con **[@shadergradient/react](https://github.com/ruucm/shadergradient)**.
La configurazione dello sfondo (colori, animazione, angolo di rotazione) è codificata in un
URL generato dall'editor visuale su [shadergradient.co](https://www.shadergradient.co/) e
salvata in `src/gradiente.js`; da quello stesso URL vengono estratti i colori usati anche
come fallback CSS.

```jsx
import { ShaderGradientCanvas, ShaderGradient } from "@shadergradient/react";
import { gradientUrl } from "../gradiente";

<ShaderGradientCanvas style={{ position: "absolute", inset: 0 }} fov={45}>
  <ShaderGradient control="query" urlString={gradientUrl} />
</ShaderGradientCanvas>
```

🔗 Repo: https://github.com/ruucm/shadergradient

### Repo GitHub #2 — Paper Shaders (effetto liquid metal)

Il logo e la scritta "Spotify" hanno un effetto metallico animato ottenuto con
**[@paper-design/shaders-react](https://github.com/paper-design/shaders)**.
Il componente `LiquidMetal` viene applicato sia a un'immagine (`Logo.png`) sia a un testo
renderizzato su canvas (`LiquidText.jsx`).

```jsx
import { LiquidMetal } from "@paper-design/shaders-react";

<LiquidMetal
  image="/Logo.png"
  width={50}
  height={50}
  colorTint="#1DD760"
  speed={1.5}
  distortion={0.07}
/>
```

🔗 Repo: https://github.com/paper-design/shaders

> Entrambe le librerie shader si basano su **three.js** e **@react-three/fiber**
> (rendering WebGL), presenti tra le dipendenze del progetto.

---

## 📝 Note

- L'API di Deezer è **pubblica e senza chiave**: non serve alcun file `.env` né
  configurazione di credenziali.
- Le anteprime audio durano circa 30 secondi; alcuni brani potrebbero non averle
  (in quel caso il player mostra "anteprima non disponibile").
- Progetto realizzato a scopo didattico come lavoro finale del corso.
