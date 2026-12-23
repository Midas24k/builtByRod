import { PageIntro } from '@/components/PageIntro';
import { ProjectInquiry } from '@/features/inquiries/ProjectInquiry';
export const metadata={title:'Start a project'};
export default function Start(){return <><PageIntro eyebrow="Your next move" title="Let’s build" accent="something." description="Start with a short project brief, or estimate your investment below."/><ProjectInquiry/></>}
