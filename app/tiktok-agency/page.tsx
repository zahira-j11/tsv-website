import type { Metadata } from 'next';
import IndustryView, { industryMetadata } from '../industries/IndustryView';
import { getIndustry } from '@/lib/industries';

const ind = getIndustry('tiktok-agency')!;

export const metadata: Metadata = industryMetadata(ind);

export default function TikTokAgencyPage() {
  return <IndustryView ind={ind} />;
}
