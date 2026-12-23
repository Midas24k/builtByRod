const key='rod-project-concept';
export function saveConcept(text:string):boolean {
 try {const prev=sessionStorage.getItem(key);sessionStorage.setItem(key,prev?prev+'\n\n'+text:text);return true;}catch{return false;}
}
export function takeConcept():string{
 try{const value=sessionStorage.getItem(key)||'';sessionStorage.removeItem(key);return value}catch{return ''}
}
export function formatMoney(n:number){return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n)}
