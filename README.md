# Jo's Home

Site estático do cardápio da Jo's Home.

## Publicação com GitHub Pages

Este projeto não usa build: o próprio `index.html` é o ponto de entrada. O workflow em `.github/workflows/pages.yml` publica automaticamente o site quando há um push para `main`. No repositório, abra **Settings → Pages** e selecione **GitHub Actions** como fonte de publicação.

Os preços, textos e imagens do cardápio são definidos em `app.js`; o layout fica em `styles.css`.
