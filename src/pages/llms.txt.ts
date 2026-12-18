import type { APIRoute } from 'astro';
import { SITE, CONTACT, PROJECTS, FAQS, NAV, formatAddress, projectPath } from '../config';
import { absUrl } from '../lib/url';

// Plain-Markdown site summary for LLMs and AI agents (https://llmstxt.org).
export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => absUrl(path, site);
  const a = CONTACT.address;

  const body = `# ${SITE.name}

> ${SITE.description}

## Key pages

${NAV.map((n) => `- [${n.label}](${url(n.href)})`).join('\n')}
${PROJECTS.map((p) => `- [${p.name} (project page)](${url(projectPath(p))})`).join('\n')}

## Business facts

- Type: Real estate developer (residential flats)
- Experience: Around 20 years in Ranchi real estate, with multiple residential projects built across the city
- Location: ${a.addressLocality}, ${a.addressRegion}, India
- Office address: ${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}
- Phone / WhatsApp: ${CONTACT.phone}
- Email: ${CONTACT.email}
- Office hours: ${CONTACT.openingHoursLabel}

## Projects

${PROJECTS.map((p) =>
  [
    `### ${p.name} (${p.status})`,
    '',
    `- Address: ${formatAddress(p.address)}`,
    p.mapUrl && `- Map: ${p.mapUrl}`,
    `- Configuration: ${p.configurations}${p.units ? `, ${p.units} units` : ''}`,
    p.unitsLeft !== undefined && `- Availability: ${p.unitsLeft} flats left`,
    p.floors && `- Building: ${p.floors}`,
    p.possession && `- Possession: ${p.possession}`,
    `- Amenities: ${p.amenities.join(', ')}`,
    `- Details: ${url(projectPath(p))}`,
    p.location && `- Area: ${p.location.area}`,
    ...(p.location?.nearby ?? []).map(
      (g) => `- ${g.title}: ${g.items.map((i) => (i.time ? `${i.name} (${i.time})` : i.name)).join('; ')}`,
    ),
    '',
    p.summary,
  ]
    .filter((line) => line !== false && line !== undefined)
    .join('\n'),
).join('\n\n')}

## FAQ

${FAQS.map((f) => `- **${f.q}** ${f.a}`).join('\n')}

## Optional

- [Sitemap](${url('sitemap-index.xml')})
`;

  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
