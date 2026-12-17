export class RuleError extends Error {}
export function check(value,message='Dieser Zug ist nicht möglich.'){
  if(!value)throw new RuleError(message);
}
export const int=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
export function dice(){
  return crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
}
export const pick=(arr,rng)=>arr[Math.floor(rng()*arr.length)];
export function shuffled(arr,rng){
  const copy=arr.slice();
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(rng()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}
