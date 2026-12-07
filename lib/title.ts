import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

const TITLE_MAX = 70;

/**
 * Titre de page : si le titre contient déjà la marque, il est utilisé tel quel ; sinon la marque est ajoutée
 * (« … | RayzVideoAI ») seulement si le <title> final reste dans la limite de 70 caractères.
 */
export function pageTitle(title: string, alreadyBranded: boolean): Metadata['title'] {
  if (alreadyBranded) return { absolute: title };
  const withBrand = `${title} | ${SITE.brandName}`;
  return { absolute: withBrand.length <= TITLE_MAX ? withBrand : title };
}
