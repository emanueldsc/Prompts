# Prompts

O site é publicado no [GitHub Pages](https://emanueldsc.github.io/Prompts/).
Cada push na branch `main` executa o build estático do Angular e publica o resultado
por meio do GitHub Actions. A publicação também pode ser iniciada manualmente na
aba Actions, pelo workflow **Deploy Angular to GitHub Pages**.

Para executar o mesmo build localmente, use Node.js 22:

```sh
npm ci
npm run build -- --configuration production,pages --base-href /Prompts/
```

Os arquivos estáticos, incluindo as páginas dos comandos, são gerados em
`dist/app/browser`. A origem do GitHub Pages deve permanecer configurada como
**GitHub Actions**.
