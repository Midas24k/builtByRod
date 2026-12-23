import { PageIntro } from '@/components/PageIntro';
import { Founder } from '@/components/Founder';
import { Conversion } from '@/components/Conversion';
export const metadata={title:'About Rod'};
export default function About(){return <><PageIntro eyebrow="Meet the maker" title="The person" accent="behind the code." description="A business-first approach to digital development."/><Founder/><Conversion/></>}
