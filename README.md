# AI Data Architect

Pick a platform (Databricks, Microsoft Fabric, Google BigQuery or AWS), your sources, freshness and outputs, and the page draws a medallion architecture (Bronze, Silver, Gold) with that provider's services plus design notes. An optional button asks an Azure AI Foundry model to explain the risks and trade-offs.

**Live demo:** [https://edneimendes.com.br/#arch](https://edneimendes.com.br/#arch)

**Stack:** Vite · GSAP · plain SVG · Azure Functions (optional, for the AI explanation). UI in Portuguese, English and Spanish.

## Quick start

```bash
npm install
npm run dev
```

The diagram works with no backend. For the AI button, run the API with the [Static Web Apps CLI](https://learn.microsoft.com/azure/static-web-apps/static-web-apps-cli-overview) and an `api/local.settings.json`:

```json
{
  "IsEncrypted": false,
  "Values": {
    "FUNCTIONS_WORKER_RUNTIME": "node",
    "AzureWebJobsStorage": "",
    "FOUNDRY_ENDPOINT": "https://<resource>.openai.azure.com",
    "FOUNDRY_DEPLOYMENT": "<deployment name>",
    "FOUNDRY_API_KEY": "<key>"
  }
}
```

```bash
npx @azure/static-web-apps-cli start http://localhost:5173 --run "npm run dev" --api-location api
```

Keys never live in the code: the API reads environment variables. Locally, use `api/local.settings.json` (already in `.gitignore`); on Azure Static Web Apps, set them under *Environment variables*.

## Project layout

| Path | What it does |
| --- | --- |
| `src/architect.js` | Provider catalog, rules that build the graph, SVG rendering and copy |
| `src/main.js`, `src/i18n.js` | Language switcher |
| `api/src/functions/chat.js` | `/api/chat` route that calls Foundry, with input size and rate limits |

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first; every change reaches `master` through a pull request reviewed by the maintainer. Please follow the [Code of Conduct](CODE_OF_CONDUCT.md) and report vulnerabilities as described in [SECURITY.md](SECURITY.md).

More detail lives in the [wiki](https://github.com/edneismendes/arquiteto-dados-ia/wiki).

## License

[MIT](LICENSE) © Ednei Mendes · [edneimendes.com.br](https://edneimendes.com.br)
