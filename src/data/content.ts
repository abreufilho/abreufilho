interface Link {
  name: string;
  url: string;
}

interface Project {
  name: string;
  url?: string;
  desc: string;
}

interface Content {
  name: string;
  tagline: string;
  bio: string;
  links: Link[];
  now: Project[];
  nowFooter: string;
  before: Project[];
  stack: Record<string, string[]>;
  resume: string[];
}

const content: Content = {
  name: 'Antonio Abreu Filho',
  tagline: 'Product builder. Geospatial engineer. PhD candidate.',
  bio: 'First lines of code in 2006 — automating bots for Tibia. Same energy, bigger problems.',
  links: [
    { name: 'GitHub', url: 'https://github.com/abreufilho' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/abreufilho' },
    { name: 'Instagram', url: 'https://instagram.com/abreufilhoantonio' },
  ],
  now: [
    { name: 'Shud', url: 'https://github.com/shudbr', desc: 'My company. Where things are happening.' },
    { name: 'Bomia', url: 'https://bomia.com.br', desc: 'Computer vision for industrial monitoring. Cameras watching plants, real-time inference, alerts.' },
    { name: 'Vocalia', url: 'https://alovocalia.com.br', desc: 'Real-time voice agents over phone calls.' },
    { name: 'Exatocarta', url: 'https://exatocarta.com.br', desc: 'AI-assisted document extraction and drafting for notaries.' },
    { name: 'AI Agent Tooling', desc: 'Building with Claude Code since February 2025. Autonomous dev workflows, memory, code introspection, browser automation. Private repos, main bet.' },
    { name: 'Apps & Extensions', desc: 'Published Swift apps, plus extensions for Chrome, VS Code and GNOME.' },
    { name: 'Bruk Tracker', url: 'https://app.bruk-tracker.com', desc: 'Vehicle tracking for the UK market. End-to-end.' },
    { name: 'PhD @ UFMG', desc: 'Beyond Clouds and Labels. Unsupervised land cover monitoring fusing Sentinel-1 radar with Sentinel-2 optical data. 2023–2027.' },
    { name: 'AlphaEarth vs Sentinel-1/2', url: 'https://alphaearth-mg.abreufilho.com.br', desc: '308,293 coffee parcels. Reproducible pipeline, paper submitted.' },
  ],
  nowFooter: 'Plus: one platform serving 15k+ users daily, electoral intelligence, Tibia Guilds, data crawlers/scrapers, SaaS, and more.',
  before: [
    { name: 'TerraQ', url: 'https://terraq.com.br', desc: 'Co-founded a GIS startup. Environmental monitoring, satellite-based deforestation detection (Terrachange), solar plant siting. SEED-MG 2021.' },
    { name: 'AgronomiQ', url: 'https://agronomiq.com.br', desc: 'Precision agriculture spinoff from TerraQ. Co-founded. Sentinel-2 pipelines, John Deere machinery spatial data, yield prediction, crop monitoring.' },
    { name: 'Equilíbrio Ambiental', url: 'https://eameioambiente.com.br', desc: 'SIGMA: environmental monitoring platform.' },
    { name: 'MSc @ UFMG', url: 'https://repositorio.ufmg.br/items/f97660fa-88ba-4f6a-8717-f4091c67ea5a', desc: '(2018–2021) Mask R-CNN on orthophotos for city-scale solar mapping across Belo Horizonte.' },
  ],
  stack: {
    'Development': ['PHP', 'Laravel', 'Vue.js', 'TypeScript', 'JavaScript', 'Python', 'Go', 'Rust', 'Dart', 'Flutter', 'Swift'],
    'Infrastructure & Self-hosting': ['Ubuntu', 'Bash', 'Docker', 'Terraform', 'Cloudflare', 'DigitalOcean', 'Magalu Cloud', 'Coolify', 'PostgreSQL', 'Redis'],
    'Agentic AI': ['Claude Code', 'Codex CLI', 'Gemini CLI', 'OpenRouter', 'GitHub Copilot'],
    'ML & Data Science': ['TensorFlow', 'PyTorch', 'NumPy', 'Pandas', 'scikit-learn', 'DuckDB'],
    'GIS & Remote Sensing': ['QGIS', 'GDAL', 'GeoPandas', 'PostGIS', 'Leaflet', 'Rasterio', 'Google Earth Engine'],
    'Realtime & Edge': ['Asterisk', 'SIP', 'RTSP', 'Traccar', 'WireGuard'],
    'Platforms & Extensions': ['macOS', 'iOS', 'Chrome', 'VS Code', 'GNOME'],
  },
  resume: ['Darghos', 'Shanera', 'Libera', 'Keltera', 'Samera', 'Calvera'],
};

export default content;
