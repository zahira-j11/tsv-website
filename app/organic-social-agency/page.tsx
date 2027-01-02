import type { Metadata } from 'next';
import IndustryView, { industryMetadata } from '../industries/IndustryView';
import { getIndustry } from '@/lib/industries';

const ind = getIndustry('organic-social-agency')!;

export const metadata: Metadata = industryMetadata(ind);

export default function OrganicSocialAgencyPage() {
  return <IndustryView ind={ind} />;
}
