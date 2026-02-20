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
    { name: 'AI Agent Tooling', desc: 'Autonomous dev workflows. Private repos, main bet.' },
    { name: 'Bruk Tracker', url: 'https://app.bruk-tracker.com', desc: 'Vehicle tracking for the UK market. Laravel, Flutter app (iOS + Android), Traccar integration. End-to-end.' },
    { name: 'PhD @ UFMG', desc: 'Beyond Clouds and Labels. Unsupervised land cover monitoring fusing Sentinel-1 radar with Sentinel-2 optical data. 2023–2027.' },
  ],
  nowFooter: 'Plus: 15k+ daily users platform, data crawlers/scrapers, SaaS, and more.',
  before: [
    { name: 'TerraQ', url: 'https://terraq.com.br', desc: 'Co-founded a GIS startup. Environmental monitoring, satellite-based deforestation detection (Terrachange), solar plant siting (SolarHeaps). SEED-MG 2021.' },
    { name: 'AgronomiQ', url: 'https://agronomiq.com.br', desc: 'Precision agriculture spinoff from TerraQ. Co-founded. Sentinel-2 pipelines, John Deere machinery spatial data, yield prediction, crop monitoring.' },
    { name: 'Equilíbrio Ambiental', url: 'https://eameioambiente.com.br', desc: 'SIGMA: environmental monitoring platform.' },
    { name: 'MSc @ UFMG', url: 'https://repositorio.ufmg.br/items/f97660fa-88ba-4f6a-8717-f4091c67ea5a', desc: '(2018–2021) Mask R-CNN on orthophotos. 30,000+ solar installations detected across Belo Horizonte. That research became SolarHeaps.' },
  ],
  stack: {
    'Development': ['Ubuntu', 'macOS', 'Docker', 'Python', 'Laravel', 'Vue.js', 'Flutter'],
    'Agentic AI': ['Claude Code', 'Codex CLI', 'Gemini CLI', 'OpenRouter', 'GitHub Copilot'],
    'ML & Data Science': ['TensorFlow', 'PyTorch', 'NumPy', 'Pandas'],
    'GIS & Remote Sensing': ['QGIS', 'GDAL', 'GeoPandas', 'PostGIS', 'Leaflet', 'Traccar'],
  },
  resume: ['Darghos', 'Shanera', 'Libera', 'Keltera', 'Samera', 'Calvera'],
};

export default content;
