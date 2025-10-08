# Moments Singulars – Travel & Gastronomy Experiences

Moments Singulars és un lloc web estàtic que presenta experiències gastronòmiques i culturals a mida arreu de Catalunya. El repositori conté les diferents pàgines HTML, la fulla d'estils principal i els recursos multimèdia necessaris per explicar el projecte en tres idiomes (català, castellà i anglès).

## Estructura del projecte

```
.
├── img/                   # Imatges utilitzades a les pàgines i seccions
├── assets/                # Logotip i altres recursos gràfics
├── i18n/                  # Fitxers JSON amb les cadenes de traducció (ca, es, en)
├── scripts/
│   └── build.js           # Script per injectar la navegació compartida
├── src/
│   └── partials/
│       └── nav.html       # Font única per al menú superior
├── app.js                 # Interaccions (carrusel, menú mòbil, etc.)
├── style.css              # Full d'estils global amb les millores responsive
├── translation.js         # Lògica per carregar les traduccions des de i18n/
└── *.html                 # Pàgines estàtiques del lloc
```

## Requisits previs

Només cal tenir instal·lat [Node.js](https://nodejs.org/) (>= 16). No s'utilitzen dependències externes: el script de build funciona amb Node natiu.

## Scripts disponibles

| Comanda            | Descripció                                                                 |
|--------------------|-----------------------------------------------------------------------------|
| `npm run build`    | Regenera totes les pàgines HTML injectant el menú de navegació compartit. |

El menú principal viu a `src/partials/nav.html`. Qualsevol canvi que es faci en aquest fitxer s'ha de propagar executant `npm run build`, que substituirà automàticament el bloc `<nav>` de totes les pàgines marcades amb `<!-- nav:start --> ... <!-- nav:end -->`.

## Traduccions

Les cadenes multilingües estan organitzades a `i18n/` en fitxers JSON per idioma. El script `translation.js` llegeix el valor de `localStorage` i actualitza qualsevol element amb l'atribut `data-i18n-key`. Si afegeixes contingut nou:

1. Defineix la clau i els textos a `i18n/ca.json`, `i18n/es.json` i `i18n/en.json`.
2. Marca l'element HTML amb `data-i18n-key="nova_clau"`.
3. Verifica la traducció carregant la pàgina i canviant d'idioma amb el selector superior.

## Flux de treball recomanat

1. **Edita el contingut** (HTML, CSS, JS o traduccions) segons correspongui.
2. Si modifiques el menú, actualitza només `src/partials/nav.html` i executa `npm run build`.
3. Revisa els canvis amb un servidor estàtic senzill (`npx serve`, `python -m http.server`, etc.).
4. Desa i comparteix el resultat.

## Millores destacades

- Navegació reutilitzable gestionada per `npm run build` per evitar duplicar codi.
- Millores responsive i d'accessibilitat (lazy loading, focus visibles, menú mòbil millorat).
- Meta descripcions i textos consistents per reforçar el SEO i el contingut.

Gaudeix creant noves experiències amb Moments Singulars! ✨