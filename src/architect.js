// Interactive "design your data architecture" section.
// Pure rules + a provider catalog: no data leaves the browser except the optional "explain with AI" call.
import gsap from 'gsap';
import { T } from './i18n.js';

// ---------- provider catalog (product names are language-neutral) ----------
const CATALOG = {
  databricks: {
    label: 'Databricks',
    ingest_batch: 'Lakeflow Connect · Auto Loader', ingest_stream: 'Structured Streaming · Kafka / Event Hubs',
    bronze: 'Delta Lake · Bronze', silver: 'Delta Lake · Silver', gold: 'Delta Lake · Gold + Metric Views',
    transform: 'Lakeflow Spark Declarative Pipelines',
    bi: 'Databricks SQL · AI/BI · Power BI', ml: 'MLflow · Model Serving', genai: 'Vector Search · Agent Bricks · Genie',
    orchestration: 'Lakeflow Jobs', governance: 'Unity Catalog', quality: 'Expectations · Lakehouse Monitoring',
    cicd: 'Asset Bundles + Git', observability: 'System tables',
  },
  fabric: {
    label: 'Microsoft Fabric',
    ingest_batch: 'Data Factory · Copy job · Mirroring', ingest_stream: 'Eventstream → Eventhouse',
    bronze: 'OneLake · Lakehouse Bronze', silver: 'OneLake · Lakehouse Silver', gold: 'OneLake · Warehouse / Lakehouse Gold',
    transform: 'Spark notebooks · Dataflows Gen2',
    bi: 'Power BI · Direct Lake', ml: 'Fabric Data Science · MLflow', genai: 'Azure AI Foundry · AI Search',
    orchestration: 'Data Factory pipelines', governance: 'Microsoft Purview · OneLake security', quality: 'Purview Data Quality',
    cicd: 'Git integration · Deployment pipelines', observability: 'Monitoring hub · Capacity Metrics',
  },
  bigquery: {
    label: 'Google BigQuery',
    ingest_batch: 'Datastream · Data Transfer Service', ingest_stream: 'Pub/Sub · Dataflow',
    bronze: 'Cloud Storage · BigQuery raw', silver: 'BigQuery curated', gold: 'BigQuery marts',
    transform: 'Dataform · BigQuery SQL',
    bi: 'Looker · Looker Studio', ml: 'BigQuery ML · Vertex AI', genai: 'Vertex AI · BigQuery vector search',
    orchestration: 'Cloud Composer · Workflows', governance: 'Dataplex · policy tags', quality: 'Dataplex Data Quality',
    cicd: 'Cloud Build · Dataform Git', observability: 'Cloud Monitoring · INFORMATION_SCHEMA',
  },
  aws: {
    label: 'AWS',
    ingest_batch: 'DMS · AppFlow · Glue', ingest_stream: 'Kinesis · MSK · Firehose',
    bronze: 'S3 raw (Parquet / Iceberg)', silver: 'S3 curated (Iceberg)', gold: 'Redshift · Athena marts',
    transform: 'Glue ETL · EMR · dbt',
    bi: 'Amazon QuickSight', ml: 'Amazon SageMaker', genai: 'Bedrock · Knowledge Bases',
    orchestration: 'Step Functions · MWAA', governance: 'Lake Formation · Glue Data Catalog', quality: 'Glue Data Quality',
    cicd: 'CodePipeline · CDK', observability: 'CloudWatch',
  },
};

// ---------- strings ----------
const A = {
  en: {
    'nav.arch': 'Architect',
    'labs.arch.t': 'Design your data architecture', 'labs.arch.d': 'Choose Databricks, Fabric, BigQuery or AWS, describe your problem and get a medallion DAG drawn for you.',
    'labs.map.t': 'Health Map', 'labs.map.d': 'Weekly Sinan notifications by municipality, with usual range and AI explanations. Open public data, no personal identification.',
    'labs.geo.t': 'Geospatial intelligence: Sedona and Python', 'labs.geo.d': 'A blog with a medallion architecture for map data on Apache Sedona, the São Paulo GeoJSON files to download, and the 286 Azure Maps samples re-done in Python.',
    'labs.gal.t': 'Which chart to use? A guide for Databricks apps', 'labs.gal.d': 'A decision tree from data type to chart, with an icon for each chart type, real São Paulo data and the AppKit React/TypeScript code.', 'labs.galgo': 'Open the gallery', 'labs.gov.t': 'A governed dashboard on Databricks', 'labs.gov.d': 'Unity Catalog row filters and column masks, an on-behalf-of app, D3 charts, and a cost calculator against Power BI Premium.', 'labs.hiv.t': 'Red December: HIV/AIDS in São Paulo', 'labs.hiv.d': 'Two maps with a swipe divider, a radial streamgraph, a regional scatterplot and filters by territory, sex, age, race/colour and year, built on open Ministry of Health data.', 'labs.hivgo': 'Open the widget',
    'labs.open': 'Open widget', 'labs.close': 'Close', 'labs.read': 'Read the blog', 'nav.blog': 'Blog',
    'arch.title': 'Design your data architecture',
    'arch.sub': 'Pick a big-data platform and describe your problem. The site draws a generalized medallion DAG with that provider’s services, as inspiration for your own design.',
    'arch.q.provider': '1. Platform', 'arch.q.sources': '2. Where does your data come from?', 'arch.q.latency': '3. How fresh must it be?', 'arch.q.out': '4. What must it deliver?',
    'arch.src.db': 'Relational databases', 'arch.src.api': 'APIs / SaaS', 'arch.src.files': 'Files (CSV, Parquet)', 'arch.src.stream': 'Events / streaming',
    'arch.lat.batch': 'Batch (hours)', 'arch.lat.rt': 'Near real time', 'arch.lat.both': 'Both',
    'arch.out.bi': 'BI dashboards', 'arch.out.ml': 'Machine learning', 'arch.out.genai': 'GenAI / RAG', 'arch.out.gov': 'Strict governance (PII, quality gates)',
    'arch.role.src_db': 'Relational DBs', 'arch.role.src_api': 'APIs / SaaS', 'arch.role.src_files': 'Files', 'arch.role.src_stream': 'Event streams',
    'arch.role.ingest_batch': 'Batch / CDC ingestion', 'arch.role.ingest_stream': 'Streaming ingestion',
    'arch.role.bronze': 'Bronze · raw', 'arch.role.silver': 'Silver · cleaned', 'arch.role.gold': 'Gold · business-ready',
    'arch.role.bi': 'BI & analytics', 'arch.role.ml': 'ML & MLOps', 'arch.role.genai': 'GenAI & RAG',
    'arch.role.orchestration': 'Orchestration', 'arch.role.governance': 'Catalog & governance', 'arch.role.quality': 'Data quality',
    'arch.role.cicd': 'CI/CD', 'arch.role.observability': 'Observability',
    'arch.cross': 'Cross-cutting', 'arch.design': 'Design notes',
    'arch.ai': 'Explain this design with AI', 'arch.ai.wait': 'Thinking…', 'arch.ai.err': 'The assistant is offline right now.',
    'arch.disclaimer': 'Generalized for inspiration. Product names and capabilities change; check each vendor’s current docs before deciding.',
    'n.medallion': 'Land raw data untouched in Bronze, clean and conform it in Silver, and serve business-ready models from Gold.',
    'n.batch': 'Prefer incremental or CDC loads over full reloads, and keep every load idempotent (merge by business key).',
    'n.stream': 'For streaming, use event-time windows with watermarks, make writes idempotent, and keep a replay path from Bronze.',
    'n.rt': 'Near real time raises cost and complexity: reserve it for the few tables that truly need it and keep the rest batch.',
    'n.gov': 'Mask PII at the Bronze to Silver boundary, enforce quality gates before promotion, and quarantine bad rows instead of failing silently.',
    'n.ml': 'Version features and models in a registry, track experiments, and monitor drift after deployment.',
    'n.genai': 'Treat the RAG corpus as a governed table: chunk, embed and refresh it from Silver, and evaluate retrieval before trusting answers.',
    'n.bi': 'Publish a semantic layer so each metric is defined once and every dashboard shows the same number.',
    'n.multi': 'With many sources, drive ingestion from configuration (metadata-driven) instead of building one pipeline per table.',
    'n.cost': 'Set budgets, tag every pipeline by project, and prefer serverless or auto-stop compute where the platform offers it.',
    'n.prov.databricks': 'Databricks: strong when Spark, ML and governance live together; Unity Catalog gives one permission model across data and AI.',
    'n.prov.fabric': 'Fabric: strong for Microsoft-centric shops; OneLake gives one copy of data and Power BI reads it directly with Direct Lake.',
    'n.prov.bigquery': 'BigQuery: strong for SQL-first teams; serverless warehouse with little infrastructure to run, ML via SQL.',
    'n.prov.aws': 'AWS: the most modular option; maximum choice, but you assemble and operate more of the pieces yourself.',
    'arch.edge.transform': 'transform',
  },
  pt: {
    'nav.arch': 'Arquitetura',
    'labs.arch.t': 'Desenhe sua Arquitetura de dados', 'labs.arch.d': 'Escolha Databricks, Fabric, BigQuery ou AWS, descreva o seu problema e receba um DAG medalhão desenhado para você.',
    'labs.map.t': 'Mapa da Saúde', 'labs.map.d': 'Notificações semanais do Sinan por município, com faixa usual e explicações por IA. Dados públicos abertos, sem identificação de pessoas.',
    'labs.geo.t': 'Inteligência geoespacial: Sedona e Python', 'labs.geo.d': 'Um blog com arquitetura medalhão para dado de mapa no Apache Sedona, os GeoJSON de São Paulo para baixar e as 286 amostras do Azure Maps refeitas em Python.',
    'labs.gal.t': 'Qual gráfico usar? Um guia para apps do Databricks', 'labs.gal.d': 'Uma árvore de decisão do tipo de dado ao gráfico, com ícone para cada tipo, dados reais de São Paulo e o código React/TypeScript do AppKit.', 'labs.galgo': 'Abrir a galeria', 'labs.gov.t': 'Um dashboard governado no Databricks', 'labs.gov.d': 'Filtro de linha e máscara de coluna no Unity Catalog, app em nome do usuário, gráficos em D3 e calculadora de custo contra o Power BI Premium.', 'labs.hiv.t': 'Dezembro Vermelho: HIV/aids em São Paulo', 'labs.hiv.d': 'Dois mapas com cortina, streamgraph radial, dispersão por região e filtros por território, sexo, idade, raça/cor e ano, com dados abertos do Ministério da Saúde.', 'labs.hivgo': 'Abrir o widget',
    'labs.open': 'Abrir widget', 'labs.close': 'Fechar', 'labs.read': 'Ler o blog', 'nav.blog': 'Blog',
    'arch.title': 'Desenhe sua arquitetura de dados',
    'arch.sub': 'Escolha uma plataforma de big data e descreva seu problema. O site desenha um DAG medalhão generalizado com os serviços desse provedor, como inspiração para o seu desenho.',
    'arch.q.provider': '1. Plataforma', 'arch.q.sources': '2. De onde vêm seus dados?', 'arch.q.latency': '3. Quão frescos precisam ser?', 'arch.q.out': '4. O que precisa entregar?',
    'arch.src.db': 'Bancos relacionais', 'arch.src.api': 'APIs / SaaS', 'arch.src.files': 'Arquivos (CSV, Parquet)', 'arch.src.stream': 'Eventos / streaming',
    'arch.lat.batch': 'Batch (horas)', 'arch.lat.rt': 'Quase tempo real', 'arch.lat.both': 'Ambos',
    'arch.out.bi': 'Dashboards de BI', 'arch.out.ml': 'Machine learning', 'arch.out.genai': 'GenAI / RAG', 'arch.out.gov': 'Governança rígida (PII, portões de qualidade)',
    'arch.role.src_db': 'Bancos relacionais', 'arch.role.src_api': 'APIs / SaaS', 'arch.role.src_files': 'Arquivos', 'arch.role.src_stream': 'Fluxos de eventos',
    'arch.role.ingest_batch': 'Ingestão batch / CDC', 'arch.role.ingest_stream': 'Ingestão streaming',
    'arch.role.bronze': 'Bronze · bruto', 'arch.role.silver': 'Silver · tratado', 'arch.role.gold': 'Gold · pronto p/ negócio',
    'arch.role.bi': 'BI e analytics', 'arch.role.ml': 'ML e MLOps', 'arch.role.genai': 'GenAI e RAG',
    'arch.role.orchestration': 'Orquestração', 'arch.role.governance': 'Catálogo e governança', 'arch.role.quality': 'Qualidade de dados',
    'arch.role.cicd': 'CI/CD', 'arch.role.observability': 'Observabilidade',
    'arch.cross': 'Transversais', 'arch.design': 'Notas de projeto',
    'arch.ai': 'Explicar este desenho com IA', 'arch.ai.wait': 'Pensando…', 'arch.ai.err': 'O assistente está offline no momento.',
    'arch.disclaimer': 'Generalizado para inspiração. Nomes e recursos de produtos mudam; consulte a documentação atual de cada fornecedor antes de decidir.',
    'n.medallion': 'Grave o dado bruto intacto na Bronze, limpe e padronize na Silver e sirva modelos prontos para o negócio na Gold.',
    'n.batch': 'Prefira cargas incrementais ou CDC a recargas completas e mantenha cada carga idempotente (merge pela chave de negócio).',
    'n.stream': 'Em streaming, use janelas por tempo do evento com watermark, torne as escritas idempotentes e mantenha um caminho de reprocesso a partir da Bronze.',
    'n.rt': 'Quase tempo real aumenta custo e complexidade: reserve para as poucas tabelas que realmente precisam e mantenha o resto em batch.',
    'n.gov': 'Mascare PII na passagem Bronze para Silver, exija portões de qualidade antes da promoção e coloque linhas ruins em quarentena em vez de falhar em silêncio.',
    'n.ml': 'Versione features e modelos num registro, acompanhe experimentos e monitore drift após a implantação.',
    'n.genai': 'Trate o corpus do RAG como uma tabela governada: fragmente, gere embeddings e atualize a partir da Silver, e avalie a recuperação antes de confiar nas respostas.',
    'n.bi': 'Publique uma camada semântica para que cada métrica seja definida uma vez e todo dashboard mostre o mesmo número.',
    'n.multi': 'Com muitas fontes, conduza a ingestão por configuração (orientada a metadados) em vez de criar um pipeline por tabela.',
    'n.cost': 'Defina orçamentos, etiquete cada pipeline por projeto e prefira computação serverless ou com desligamento automático quando a plataforma oferecer.',
    'n.prov.databricks': 'Databricks: forte quando Spark, ML e governança vivem juntos; o Unity Catalog dá um único modelo de permissão para dados e IA.',
    'n.prov.fabric': 'Fabric: forte para ambientes centrados em Microsoft; o OneLake mantém uma cópia dos dados e o Power BI lê direto com Direct Lake.',
    'n.prov.bigquery': 'BigQuery: forte para equipes que pensam em SQL; warehouse serverless com pouca infraestrutura para operar e ML via SQL.',
    'n.prov.aws': 'AWS: a opção mais modular; máxima escolha, mas você monta e opera mais peças por conta própria.',
    'arch.edge.transform': 'transformação',
  },
  es: {
    'nav.arch': 'Arquitectura',
    'labs.arch.t': 'Diseña tu arquitectura de datos', 'labs.arch.d': 'Elige Databricks, Fabric, BigQuery o AWS, describe tu problema y recibe un DAG medallón dibujado para ti.',
    'labs.map.t': 'Mapa de Salud', 'labs.map.d': 'Notificaciones semanales de Sinan por municipio, con rango usual y explicaciones con IA. Datos públicos abiertos, sin identificación de personas.',
    'labs.geo.t': 'Inteligencia geoespacial: Sedona y Python', 'labs.geo.d': 'Un blog con arquitectura medallón para datos de mapa en Apache Sedona, los GeoJSON de São Paulo para descargar y las 286 muestras de Azure Maps rehechas en Python.',
    'labs.gal.t': '¿Qué gráfico usar? Una guía para apps de Databricks', 'labs.gal.d': 'Un árbol de decisión del tipo de dato al gráfico, con un ícono por tipo, datos reales de São Paulo y el código React/TypeScript de AppKit.', 'labs.galgo': 'Abrir la galería', 'labs.gov.t': 'Un dashboard gobernado en Databricks', 'labs.gov.d': 'Filtros de fila y máscaras de columna en Unity Catalog, app en nombre del usuario, gráficos en D3 y calculadora de costo frente a Power BI Premium.', 'labs.hiv.t': 'Diciembre Rojo: VIH/sida en São Paulo', 'labs.hiv.d': 'Dos mapas con cortina, streamgraph radial, dispersión por región y filtros por territorio, sexo, edad, raza/color y año, con datos abiertos del Ministerio de Salud.', 'labs.hivgo': 'Abrir el widget',
    'labs.open': 'Abrir widget', 'labs.close': 'Cerrar', 'labs.read': 'Leer el blog', 'nav.blog': 'Blog',
    'arch.title': 'Diseña tu arquitectura de datos',
    'arch.sub': 'Elige una plataforma de big data y describe tu problema. El sitio dibuja un DAG medallón generalizado con los servicios de ese proveedor, como inspiración para tu diseño.',
    'arch.q.provider': '1. Plataforma', 'arch.q.sources': '2. ¿De dónde vienen tus datos?', 'arch.q.latency': '3. ¿Qué tan frescos deben ser?', 'arch.q.out': '4. ¿Qué debe entregar?',
    'arch.src.db': 'Bases relacionales', 'arch.src.api': 'APIs / SaaS', 'arch.src.files': 'Archivos (CSV, Parquet)', 'arch.src.stream': 'Eventos / streaming',
    'arch.lat.batch': 'Batch (horas)', 'arch.lat.rt': 'Casi tiempo real', 'arch.lat.both': 'Ambos',
    'arch.out.bi': 'Dashboards de BI', 'arch.out.ml': 'Machine learning', 'arch.out.genai': 'GenAI / RAG', 'arch.out.gov': 'Gobierno estricto (PII, compuertas de calidad)',
    'arch.role.src_db': 'Bases relacionales', 'arch.role.src_api': 'APIs / SaaS', 'arch.role.src_files': 'Archivos', 'arch.role.src_stream': 'Flujos de eventos',
    'arch.role.ingest_batch': 'Ingesta batch / CDC', 'arch.role.ingest_stream': 'Ingesta streaming',
    'arch.role.bronze': 'Bronze · crudo', 'arch.role.silver': 'Silver · depurado', 'arch.role.gold': 'Gold · listo p/ negocio',
    'arch.role.bi': 'BI y analytics', 'arch.role.ml': 'ML y MLOps', 'arch.role.genai': 'GenAI y RAG',
    'arch.role.orchestration': 'Orquestación', 'arch.role.governance': 'Catálogo y gobierno', 'arch.role.quality': 'Calidad de datos',
    'arch.role.cicd': 'CI/CD', 'arch.role.observability': 'Observabilidad',
    'arch.cross': 'Transversales', 'arch.design': 'Notas de diseño',
    'arch.ai': 'Explicar este diseño con IA', 'arch.ai.wait': 'Pensando…', 'arch.ai.err': 'El asistente está fuera de línea por ahora.',
    'arch.disclaimer': 'Generalizado como inspiración. Los nombres y capacidades de los productos cambian; consulta la documentación vigente de cada proveedor antes de decidir.',
    'n.medallion': 'Aterriza el dato crudo intacto en Bronze, límpialo y conformalo en Silver, y sirve modelos listos para el negocio desde Gold.',
    'n.batch': 'Prefiere cargas incrementales o CDC a recargas completas y mantén cada carga idempotente (merge por clave de negocio).',
    'n.stream': 'En streaming, usa ventanas por tiempo del evento con watermark, haz las escrituras idempotentes y conserva una ruta de reproceso desde Bronze.',
    'n.rt': 'Casi tiempo real aumenta costo y complejidad: resérvalo para las pocas tablas que lo necesitan y deja el resto en batch.',
    'n.gov': 'Enmascara PII en el paso de Bronze a Silver, exige compuertas de calidad antes de promover y pon filas malas en cuarentena en vez de fallar en silencio.',
    'n.ml': 'Versiona features y modelos en un registro, registra experimentos y monitorea el drift tras el despliegue.',
    'n.genai': 'Trata el corpus de RAG como una tabla gobernada: fragmenta, genera embeddings y actualízalo desde Silver, y evalúa la recuperación antes de confiar en las respuestas.',
    'n.bi': 'Publica una capa semántica para que cada métrica se defina una vez y todo dashboard muestre el mismo número.',
    'n.multi': 'Con muchas fuentes, conduce la ingesta por configuración (guiada por metadatos) en vez de crear un pipeline por tabla.',
    'n.cost': 'Define presupuestos, etiqueta cada pipeline por proyecto y prefiere cómputo serverless o con apagado automático cuando la plataforma lo ofrezca.',
    'n.prov.databricks': 'Databricks: fuerte cuando Spark, ML y gobierno conviven; Unity Catalog da un solo modelo de permisos para datos e IA.',
    'n.prov.fabric': 'Fabric: fuerte en entornos centrados en Microsoft; OneLake mantiene una copia de los datos y Power BI los lee directo con Direct Lake.',
    'n.prov.bigquery': 'BigQuery: fuerte para equipos orientados a SQL; warehouse serverless con poca infraestructura que operar y ML vía SQL.',
    'n.prov.aws': 'AWS: la opción más modular; máxima elección, pero armas y operas más piezas por tu cuenta.',
    'arch.edge.transform': 'transformación',
  },
};
for (const l of Object.keys(A)) Object.assign(T[l], A[l]);

// ---------- state + rules ----------
const state = { provider: 'databricks', sources: new Set(['db', 'api']), latency: 'batch', out: new Set(['bi', 'ml']) };

function buildGraph(s) {
  const nodes = [], edges = [];
  const add = (id, col, extra = {}) => nodes.push({ id, col, ...extra });
  const srcs = ['db', 'api', 'files', 'stream'].filter(k => s.sources.has(k));
  // relational sources go through CDC (the streaming path) when freshness is near real time
  const viaBatch = k => k !== 'stream' && !(k === 'db' && s.latency === 'rt');
  const useBatch = srcs.some(viaBatch);
  const useStream = s.sources.has('stream') || (s.sources.has('db') && s.latency !== 'batch');

  srcs.forEach(k => add('src_' + k, 0));
  if (useBatch) add('ingest_batch', 1);
  if (useStream) add('ingest_stream', 1);
  add('bronze', 2); add('silver', 2); add('gold', 2);
  ['bi', 'ml', 'genai'].filter(k => s.out.has(k)).forEach(k => add(k, 3));

  for (const k of srcs) {
    const id = 'src_' + k;
    if (viaBatch(k)) edges.push([id, 'ingest_batch']);
    if (k === 'stream' || (k === 'db' && s.latency !== 'batch')) edges.push([id, 'ingest_stream']);
  }
  if (useBatch) edges.push(['ingest_batch', 'bronze']);
  if (useStream) edges.push(['ingest_stream', 'bronze']);
  edges.push(['bronze', 'silver', 'transform'], ['silver', 'gold', 'transform']);
  if (s.out.has('bi')) edges.push(['gold', 'bi']);
  if (s.out.has('ml')) edges.push(['silver', 'ml']);
  if (s.out.has('genai')) edges.push(['silver', 'genai']);

  const cross = ['orchestration', 'governance'];
  if (s.out.has('gov')) cross.push('quality');
  cross.push('cicd', 'observability');
  return { nodes, edges, cross };
}

function notes(s, lang) {
  const t = T[lang], n = [t['n.medallion']];
  if ([...s.sources].some(k => k !== 'stream' && !(k === 'db' && s.latency === 'rt'))) n.push(t['n.batch']);
  if (s.sources.has('stream') || (s.sources.has('db') && s.latency !== 'batch')) n.push(t['n.stream']);
  if (s.latency !== 'batch') n.push(t['n.rt']);
  if (s.sources.size > 2) n.push(t['n.multi']);
  if (s.out.has('gov')) n.push(t['n.gov']);
  if (s.out.has('bi')) n.push(t['n.bi']);
  if (s.out.has('ml')) n.push(t['n.ml']);
  if (s.out.has('genai')) n.push(t['n.genai']);
  n.push(t['n.cost'], t['n.prov.' + s.provider]);
  return n;
}

// ---------- SVG rendering ----------
const W = 1000, NW = 206, NH = 62;
const COLX = [8, 262, 516, 786];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function wrap(text, max) {
  const words = text.split(' '), lines = []; let cur = '';
  for (const w of words) { if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) lines.push(cur);
  return lines.slice(0, 2);
}

function render(lang) {
  const t = T[lang], cat = CATALOG[state.provider];
  const g = buildGraph(state);
  const byCol = [[], [], [], []];
  g.nodes.forEach(n => byCol[n.col].push(n));
  const H = Math.max(360, ...byCol.map(c => c.length * (NH + 26) + 20));
  // lake column keeps a fixed vertical rhythm so the transform labels have room
  const lakeGap = (H - 3 * NH) / 4;
  byCol.forEach((col, ci) => {
    col.forEach((n, i) => {
      n.x = COLX[ci];
      if (ci === 2) n.y = lakeGap + i * (NH + lakeGap);
      else { const slot = H / col.length; n.y = slot * i + (slot - NH) / 2; }
    });
  });
  const pos = Object.fromEntries(g.nodes.map(n => [n.id, n]));
  const crossY = H + 34;
  const total = crossY + NH + 28;

  let svg = `<svg viewBox="0 0 ${W} ${total}" role="img" aria-label="${esc(t['arch.title'])}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker></defs>`;

  // edges
  for (const [a, b, kind] of g.edges) {
    const A_ = pos[a], B_ = pos[b];
    let d;
    if (A_.col === B_.col) {            // vertical hop inside the lake column
      const x = A_.x + NW / 2;
      d = `M${x} ${A_.y + NH} L${x} ${B_.y}`;
      svg += `<path class="edge" d="${d}" marker-end="url(#ah)"/>`;
      if (kind === 'transform') svg += `<text class="elabel" x="${x + 10}" y="${(A_.y + NH + B_.y) / 2 + 4}">${esc(cat.transform)}</text>`;
    } else {
      const x1 = A_.x + NW, y1 = A_.y + NH / 2, x2 = B_.x, y2 = B_.y + NH / 2, mx = (x1 + x2) / 2;
      d = `M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
      svg += `<path class="edge" d="${d}" marker-end="url(#ah)"/>`;
    }
  }
  // nodes
  for (const n of g.nodes) {
    const role = t['arch.role.' + n.id];
    const prod = n.id.startsWith('src_') ? '' : cat[n.id];
    const cls = n.id.startsWith('src_') ? 'src' : n.col === 2 ? 'lake ' + n.id : n.col === 3 ? 'out' : 'ing';
    svg += `<g class="node ${cls}" transform="translate(${n.x} ${n.y})"><rect width="${NW}" height="${NH}" rx="12"/>`;
    svg += `<text class="role" x="12" y="${prod ? 20 : 37}">${esc(role)}</text>`;
    wrap(prod, 30).forEach((ln, i) => { svg += `<text class="prod" x="12" y="${38 + i * 15}">${esc(ln)}</text>`; });
    svg += `</g>`;
  }
  // cross-cutting band
  svg += `<text class="band" x="8" y="${crossY - 12}">${esc(t['arch.cross'])}</text>`;
  const cw = (W - 16 - (g.cross.length - 1) * 12) / g.cross.length;
  g.cross.forEach((id, i) => {
    const x = 8 + i * (cw + 12);
    svg += `<g class="node cross" transform="translate(${x} ${crossY})"><rect width="${cw}" height="${NH}" rx="12"/>`;
    svg += `<text class="role" x="12" y="20">${esc(t['arch.role.' + id])}</text>`;
    wrap(cat[id], Math.floor(cw / 7)).forEach((ln, j) => { svg += `<text class="prod" x="12" y="${38 + j * 15}">${esc(ln)}</text>`; });
    svg += `</g>`;
  });
  svg += '</svg>';
  return { svg, graph: g };
}

// ---------- UI wiring ----------
export function initArchitect({ getLang }) {
  const box = document.getElementById('archDiagram');
  const list = document.getElementById('archNotes');
  const form = document.getElementById('archForm');
  if (!box || !form) return;

  const draw = (animate = true) => {
    const lang = getLang();
    const { svg } = render(lang);
    box.innerHTML = svg;
    list.innerHTML = notes(state, lang).map(x => `<li>${esc(x)}</li>`).join('');
    if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.from(box.querySelectorAll('.node'), { opacity: 0, y: 14, duration: 0.5, stagger: 0.035, ease: 'power2.out' });
      gsap.from(box.querySelectorAll('.edge'), { opacity: 0, duration: 0.6, delay: 0.25 });
    }
  };

  const read = () => {
    const f = new FormData(form);
    state.provider = f.get('provider') || 'databricks';
    state.latency = f.get('latency') || 'batch';
    state.sources = new Set(f.getAll('src'));
    state.out = new Set(f.getAll('out'));
    if (state.sources.size === 0) { state.sources.add('db'); form.querySelector('[name=src][value=db]').checked = true; }
  };
  form.addEventListener('change', () => { read(); draw(); });
  document.addEventListener('langchange', () => draw(false));
  read(); draw(false);

  // first time the section scrolls in, play the entrance
  const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { draw(true); io.disconnect(); } }, { threshold: 0.25 });
  io.observe(box);

  // optional AI explanation (Azure AI Foundry through /api/chat)
  const btn = document.getElementById('archAi'), out = document.getElementById('archAnswer');
  btn.addEventListener('click', async () => {
    const lang = getLang();
    out.textContent = T[lang]['arch.ai.wait'];
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ mode: 'architecture', lang, question: 'explain', context: {
          provider: CATALOG[state.provider].label, sources: [...state.sources], latency: state.latency, outputs: [...state.out] } }) });
      if (!r.ok) throw new Error(r.status);
      out.textContent = (await r.json()).answer;
    } catch { out.textContent = T[lang]['arch.ai.err']; }
  });
}
