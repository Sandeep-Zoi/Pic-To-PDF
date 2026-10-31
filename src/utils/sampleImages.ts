import { ImageItem } from '../types.ts';

// Helper to create data URLs from SVG strings
function createSvgDataUrl(svgString: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString.trim())}`;
}

export function getSampleImages(): ImageItem[] {
  const sample1Svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1100" width="800" height="1100">
    <defs>
      <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4F46E5"/>
        <stop offset="100%" stop-color="#06B6D4"/>
      </linearGradient>
    </defs>
    <rect width="800" height="1100" fill="#FFFFFF"/>
    <rect x="0" y="0" width="800" height="18" fill="url(#g1)"/>
    <rect x="50" y="50" width="60" height="60" rx="14" fill="url(#g1)"/>
    <path d="M70 70 L90 70 L90 90 L70 90 Z" fill="#FFFFFF" fill-opacity="0.3"/>
    <path d="M75 75 L85 75 L85 85 L75 85 Z" fill="#FFFFFF"/>
    <text x="130" y="80" font-family="system-ui, sans-serif" font-size="28" font-weight="bold" fill="#0F172A">ACME SOLUTIONS</text>
    <text x="130" y="102" font-family="system-ui, sans-serif" font-size="14" fill="#64748B">Enterprise Cloud Infrastructure Services</text>
    
    <text x="750" y="75" font-family="system-ui, sans-serif" font-size="24" font-weight="bold" fill="#4F46E5" text-anchor="end">INVOICE</text>
    <text x="750" y="98" font-family="system-ui, sans-serif" font-size="14" fill="#64748B" text-anchor="end">INV-2026-0891</text>
    
    <line x1="50" y1="140" x2="750" y2="140" stroke="#E2E8F0" stroke-width="2"/>
    
    <text x="50" y="180" font-family="system-ui, sans-serif" font-size="12" font-weight="bold" fill="#64748B" letter-spacing="1">BILLED TO</text>
    <text x="50" y="206" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="#1E293B">Apex Dynamics Inc.</text>
    <text x="50" y="228" font-family="system-ui, sans-serif" font-size="14" fill="#64748B">100 Innovation Blvd, Suite 400</text>
    <text x="50" y="248" font-family="system-ui, sans-serif" font-size="14" fill="#64748B">San Francisco, CA 94107</text>
    
    <text x="550" y="180" font-family="system-ui, sans-serif" font-size="12" font-weight="bold" fill="#64748B" letter-spacing="1">DETAILS</text>
    <text x="550" y="206" font-family="system-ui, sans-serif" font-size="14" fill="#64748B">Issue Date: <tspan font-weight="bold" fill="#1E293B">Oct 28, 2026</tspan></text>
    <text x="550" y="228" font-family="system-ui, sans-serif" font-size="14" fill="#64748B">Due Date: <tspan font-weight="bold" fill="#1E293B">Nov 15, 2026</tspan></text>
    <text x="550" y="248" font-family="system-ui, sans-serif" font-size="14" fill="#64748B">PO Number: <tspan font-weight="bold" fill="#1E293B">PO-99412</tspan></text>
    
    <rect x="50" y="290" width="700" height="42" rx="8" fill="#F8FAFC"/>
    <text x="70" y="316" font-family="system-ui, sans-serif" font-size="13" font-weight="bold" fill="#475569">DESCRIPTION</text>
    <text x="450" y="316" font-family="system-ui, sans-serif" font-size="13" font-weight="bold" fill="#475569" text-anchor="middle">QTY</text>
    <text x="580" y="316" font-family="system-ui, sans-serif" font-size="13" font-weight="bold" fill="#475569" text-anchor="end">RATE</text>
    <text x="730" y="316" font-family="system-ui, sans-serif" font-size="13" font-weight="bold" fill="#475569" text-anchor="end">AMOUNT</text>
    
    <!-- Item 1 -->
    <text x="70" y="370" font-family="system-ui, sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Cloud Migration &amp; Architecture</text>
    <text x="70" y="392" font-family="system-ui, sans-serif" font-size="13" fill="#64748B">Full cluster migration to multi-region Kubernetes</text>
    <text x="450" y="378" font-family="system-ui, sans-serif" font-size="14" fill="#334155" text-anchor="middle">1</text>
    <text x="580" y="378" font-family="system-ui, sans-serif" font-size="14" fill="#334155" text-anchor="end">$4,500.00</text>
    <text x="730" y="378" font-family="system-ui, sans-serif" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="end">$4,500.00</text>
    <line x1="50" y1="416" x2="750" y2="416" stroke="#F1F5F9" stroke-width="1"/>
    
    <!-- Item 2 -->
    <text x="70" y="452" font-family="system-ui, sans-serif" font-size="15" font-weight="bold" fill="#1E293B">Security &amp; Compliance Audit</text>
    <text x="70" y="474" font-family="system-ui, sans-serif" font-size="13" fill="#64748B">SOC-2 Type II assessment and pen testing</text>
    <text x="450" y="460" font-family="system-ui, sans-serif" font-size="14" fill="#334155" text-anchor="middle">1</text>
    <text x="580" y="460" font-family="system-ui, sans-serif" font-size="14" fill="#334155" text-anchor="end">$2,800.00</text>
    <text x="730" y="460" font-family="system-ui, sans-serif" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="end">$2,800.00</text>
    <line x1="50" y1="498" x2="750" y2="498" stroke="#F1F5F9" stroke-width="1"/>
    
    <!-- Item 3 -->
    <text x="70" y="534" font-family="system-ui, sans-serif" font-size="15" font-weight="bold" fill="#1E293B">24/7 Dedicated SRE Support</text>
    <text x="70" y="556" font-family="system-ui, sans-serif" font-size="13" fill="#64748B">Monthly SLA tier coverage for mission-critical apps</text>
    <text x="450" y="542" font-family="system-ui, sans-serif" font-size="14" fill="#334155" text-anchor="middle">1</text>
    <text x="580" y="542" font-family="system-ui, sans-serif" font-size="14" fill="#334155" text-anchor="end">$1,250.00</text>
    <text x="730" y="542" font-family="system-ui, sans-serif" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="end">$1,250.00</text>
    <line x1="50" y1="580" x2="750" y2="580" stroke="#F1F5F9" stroke-width="1"/>
    
    <!-- Totals -->
    <text x="580" y="620" font-family="system-ui, sans-serif" font-size="14" fill="#64748B" text-anchor="end">Subtotal:</text>
    <text x="730" y="620" font-family="system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1E293B" text-anchor="end">$8,550.00</text>
    <text x="580" y="650" font-family="system-ui, sans-serif" font-size="14" fill="#64748B" text-anchor="end">Tax (8.25%):</text>
    <text x="730" y="650" font-family="system-ui, sans-serif" font-size="14" fill="#1E293B" text-anchor="end">$705.38</text>
    
    <rect x="500" y="675" width="250" height="50" rx="8" fill="#EEF2FF"/>
    <text x="520" y="707" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="#3730A3">TOTAL DUE:</text>
    <text x="730" y="708" font-family="system-ui, sans-serif" font-size="20" font-weight="bold" fill="#4F46E5" text-anchor="end">$9,255.38</text>
    
    <!-- Footer stamp -->
    <rect x="50" y="940" width="700" height="90" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1"/>
    <text x="70" y="975" font-family="system-ui, sans-serif" font-size="13" font-weight="bold" fill="#334155">PAYMENT INSTRUCTIONS</text>
    <text x="70" y="1000" font-family="system-ui, sans-serif" font-size="12" fill="#64748B">Wire routing: 121000358 | Account: 994821034 | Bank: Silicon Valley Commerce</text>
  </svg>`;

  const sample2Svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0F172A"/>
        <stop offset="40%" stop-color="#312E81"/>
        <stop offset="70%" stop-color="#C026D3"/>
        <stop offset="90%" stop-color="#F97316"/>
        <stop offset="100%" stop-color="#FDE047"/>
      </linearGradient>
      <radialGradient id="sun" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFFBEB"/>
        <stop offset="40%" stop-color="#FDE047"/>
        <stop offset="100%" stop-color="#F97316" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E1B4B"/>
        <stop offset="50%" stop-color="#0F172A"/>
        <stop offset="100%" stop-color="#020617"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#skyGrad)"/>
    <circle cx="600" cy="460" r="160" fill="url(#sun)"/>
    
    <!-- Mountain ranges in background -->
    <polygon points="0,520 220,320 420,520" fill="#3B0764" fill-opacity="0.8"/>
    <polygon points="260,520 500,280 720,520" fill="#2E1065" fill-opacity="0.9"/>
    <polygon points="560,520 820,240 1060,520" fill="#1E1B4B"/>
    <polygon points="850,520 1080,360 1200,480 1200,520" fill="#3B0764" fill-opacity="0.85"/>
    
    <!-- Water reflection -->
    <rect x="0" y="520" width="1200" height="280" fill="url(#lake)"/>
    <ellipse cx="600" cy="550" rx="140" ry="25" fill="#FDE047" fill-opacity="0.3"/>
    <ellipse cx="600" cy="590" rx="190" ry="20" fill="#F97316" fill-opacity="0.25"/>
    <ellipse cx="600" cy="630" rx="240" ry="15" fill="#C026D3" fill-opacity="0.2"/>
    
    <!-- Pine trees silhouette -->
    <polygon points="60,550 90,440 120,550" fill="#020617"/>
    <polygon points="100,560 135,420 170,560" fill="#020617"/>
    <polygon points="150,570 190,460 230,570" fill="#020617"/>
    <polygon points="980,560 1020,430 1060,560" fill="#020617"/>
    <polygon points="1040,570 1080,450 1120,570" fill="#020617"/>
    
    <!-- Landscape title overlay -->
    <rect x="40" y="40" width="360" height="65" rx="12" fill="#0F172A" fill-opacity="0.6"/>
    <text x="60" y="70" font-family="system-ui, sans-serif" font-size="20" font-weight="bold" fill="#F8FAFC">Alpine Sunset Valley</text>
    <text x="60" y="90" font-family="system-ui, sans-serif" font-size="12" fill="#94A3B8">High Dynamic Range Photography • JPEG</text>
  </svg>`;

  const sample3Svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 900" width="900" height="900">
    <rect width="900" height="900" fill="#0F172A"/>
    <!-- Blueprint grid -->
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1E293B" stroke-width="1"/>
      </pattern>
      <linearGradient id="neonG" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38BDF8"/>
        <stop offset="100%" stop-color="#818CF8"/>
      </linearGradient>
    </defs>
    <rect width="900" height="900" fill="url(#grid)"/>
    
    <!-- Title -->
    <text x="80" y="90" font-family="monospace" font-size="26" font-weight="bold" fill="#38BDF8">SYSTEM ARCHITECTURE MATRIX</text>
    <text x="80" y="120" font-family="system-ui, sans-serif" font-size="14" fill="#94A3B8">Microservices Topology &amp; Distributed Event Bus</text>
    
    <!-- Nodes -->
    <rect x="100" y="220" width="200" height="110" rx="12" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
    <text x="130" y="260" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="#F8FAFC">API Gateway</text>
    <text x="130" y="285" font-family="monospace" font-size="12" fill="#38BDF8">Envoy / gRPC</text>
    <text x="130" y="305" font-family="system-ui, sans-serif" font-size="11" fill="#94A3B8">Rate limit: 25k req/s</text>
    
    <rect x="400" y="160" width="220" height="110" rx="12" fill="#1E293B" stroke="#818CF8" stroke-width="2"/>
    <text x="430" y="200" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="#F8FAFC">Auth Engine</text>
    <text x="430" y="225" font-family="monospace" font-size="12" fill="#818CF8">OAuth2 / OIDC</text>
    <text x="430" y="245" font-family="system-ui, sans-serif" font-size="11" fill="#94A3B8">Latency p99: &lt;4ms</text>
    
    <rect x="400" y="320" width="220" height="110" rx="12" fill="#1E293B" stroke="#34D399" stroke-width="2"/>
    <text x="430" y="360" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="#F8FAFC">Data Pipeline</text>
    <text x="430" y="385" font-family="monospace" font-size="12" fill="#34D399">Kafka Streams</text>
    <text x="430" y="405" font-family="system-ui, sans-serif" font-size="11" fill="#94A3B8">Throughput: 1.2 GB/s</text>
    
    <!-- Connectors -->
    <path d="M 300 275 L 400 215" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4"/>
    <path d="M 300 275 L 400 375" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4"/>
    
    <!-- Database cluster -->
    <rect x="680" y="240" width="180" height="140" rx="16" fill="#1E293B" stroke="#F59E0B" stroke-width="2"/>
    <text x="710" y="280" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="#F8FAFC">Primary Store</text>
    <text x="710" y="305" font-family="monospace" font-size="12" fill="#F59E0B">PostgreSQL</text>
    <text x="710" y="325" font-family="system-ui, sans-serif" font-size="11" fill="#94A3B8">3x Read Replicas</text>
    <text x="710" y="345" font-family="system-ui, sans-serif" font-size="11" fill="#34D399">● High Availability</text>
    
    <path d="M 620 215 L 680 290" fill="none" stroke="#818CF8" stroke-width="2"/>
    <path d="M 620 375 L 680 320" fill="none" stroke="#34D399" stroke-width="2"/>
    
    <!-- Legend box -->
    <rect x="100" y="600" width="700" height="180" rx="12" fill="#131F37" stroke="#334155" stroke-width="1"/>
    <text x="130" y="640" font-family="system-ui, sans-serif" font-size="15" font-weight="bold" fill="#F8FAFC">Architecture Status &amp; Specifications</text>
    <text x="130" y="670" font-family="system-ui, sans-serif" font-size="13" fill="#94A3B8">• All nodes deployed across 3 cloud availability zones with auto-failover</text>
    <text x="130" y="695" font-family="system-ui, sans-serif" font-size="13" fill="#94A3B8">• Encrypted at rest (AES-256-GCM) and TLS 1.3 in-transit</text>
    <text x="130" y="720" font-family="system-ui, sans-serif" font-size="13" fill="#94A3B8">• Automatic horizontal scaling based on queue depth and CPU utilization</text>
  </svg>`;

  return [
    {
      id: 'sample-invoice',
      name: 'invoice-oct2026.png',
      type: 'image/png',
      size: 142800,
      width: 800,
      height: 1100,
      src: createSvgDataUrl(sample1Svg),
      rotation: 0,
      filter: 'none',
      aspectRatio: 800 / 1100,
    },
    {
      id: 'sample-landscape',
      name: 'alpine-sunset.jpg',
      type: 'image/jpeg',
      size: 285400,
      width: 1200,
      height: 800,
      src: createSvgDataUrl(sample2Svg),
      rotation: 0,
      filter: 'none',
      aspectRatio: 1200 / 800,
    },
    {
      id: 'sample-blueprint',
      name: 'system-matrix.png',
      type: 'image/png',
      size: 198200,
      width: 900,
      height: 900,
      src: createSvgDataUrl(sample3Svg),
      rotation: 0,
      filter: 'none',
      aspectRatio: 1,
    },
  ];
}
