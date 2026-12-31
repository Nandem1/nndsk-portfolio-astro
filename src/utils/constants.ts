import { IDENTITY } from '@/utils/identity';

export const SITE_METADATA = {
  title: `${IDENTITY.names.handle} · ${IDENTITY.names.professional}, desarrollador fullstack`,
  description:
    'nndsk es la marca de Vicente Aguirre, alias Nande. Desarrollador fullstack en Coquimbo, Chile. ERP de un supermercado y un launcher de Ragnarok Online para Linux.',
  url: IDENTITY.origin,
  locale: 'es_CL',
} as const;

export const NAV_LINKS = [
  { href: '/#bio', label: 'Bio' },
  { href: '/#work', label: 'Proyectos' },
  { href: '/#contact', label: 'Contacto' },
];
