The project is built for **Azure Static Web Apps** (Free plan works).

1. Create a Static Web App with source *Other*.
2. `npm run build` and deploy `dist` with the API in `api` (SWA CLI `swa deploy` or the Azure/static-web-apps-deploy action).
3. Set `FOUNDRY_ENDPOINT`, `FOUNDRY_DEPLOYMENT` and `FOUNDRY_API_KEY` under *Environment variables*.
4. Add a budget alert on the Foundry resource.
