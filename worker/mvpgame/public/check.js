export class RuleError extends Error {}
export function check(value,message='Dieser Zug ist nicht möglich.'){
  if(!value)throw new RuleError(message);
}
export const int=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
