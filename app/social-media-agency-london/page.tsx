import type { Metadata } from 'next';
import IndustryView, { industryMetadata } from '../industries/IndustryView';
import { getIndustry } from '@/lib/industries';

const ind = getIndustry('social-media-agency-london')!;

export const metadata: Metadata = industryMetadata(ind);

export default function SocialMediaAgencyLondonPage() {
  return <IndustryView ind={ind} />;
}
