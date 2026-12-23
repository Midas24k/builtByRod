import { PageIntro } from '@/components/PageIntro';
import { ServiceOfferings } from '@/components/ServiceOfferings';
import { BuildProcess } from '@/components/BuildProcess';
import { WebsiteCare } from '@/components/WebsiteCare';
import { Conversion } from '@/components/Conversion';
export const metadata={title:'Services'};
export default function Services(){return <><PageIntro eyebrow="Services" title="Technology with" accent="purpose." description="Custom digital solutions designed around your business goals."/><ServiceOfferings/><BuildProcess/><WebsiteCare/><Conversion/></>}
