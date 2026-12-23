import {formatMoney} from '@/lib/project-brief';
export const projectTypes={landing:{label:'Landing page',base:350},business:{label:'Business website',base:650},store:{label:'Online storefront',base:1200},custom:{label:'Custom web application',base:2000}};
export type ProjectType=keyof typeof projectTypes;
export const extras=[{label:'Appointment booking',price:200},{label:'E-commerce functionality',price:450},{label:'Custom animation',price:150},{label:'Advanced forms',price:100}] as const;
export function calculateEstimate(type:ProjectType,pages:number,features:readonly number[]){
 const min=projectTypes[type].base+(Math.max(1,Math.min(15,pages))-1)*75+features.reduce((sum,i)=>sum+(extras[i]?.price||0),0);
 const max=Math.ceil(min*1.3/50)*50;
 return {min,max,range:formatMoney(min)+' – '+formatMoney(max)};
}
