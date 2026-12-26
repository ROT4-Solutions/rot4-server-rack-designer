# ROT4 Server Rack Designer

Plan rack space, equipment placement, power and weight.

English-language, dependency-free client-side web application. Export JSON and use Print / PDF for a printable engineering report. All data stays in the browser until explicitly exported. No authentication or backend required.

## Run

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory docs
node --test
```
Open http://127.0.0.1:8000. Enable GitHub Pages from main /docs.

MIT license. https://rot4.com.eg. See on-page methodology for scope and limitations.
