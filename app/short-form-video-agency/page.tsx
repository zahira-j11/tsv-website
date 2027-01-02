import type { Metadata } from 'next';
import IndustryView, { industryMetadata } from '../industries/IndustryView';
import { getIndustry } from '@/lib/industries';

const ind = getIndustry('short-form-video-agency')!;

export const metadata: Metadata = industryMetadata(ind);

export default function ShortFormVideoAgencyPage() {
  return <IndustryView ind={ind} />;
}
