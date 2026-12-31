export function summarize(rows) {
  const fee=rows.reduce((s,r)=>s+r.fee,0);
  const deduction=rows.reduce((s,r)=>s+r.deduction,0);
  return {fee,deduction,rate:fee>0?deduction/fee*100:null,count:new Set(rows.map(r=>r.hospital)).size};
}
export function group(rows,key) {
  const groups=new Map();
  for (const row of rows) {
    if (!groups.has(row[key])) groups.set(row[key],[]);
    groups.get(row[key]).push(row);
  }
  return [...groups.keys()].sort().map(label=>({label,...summarize(groups.get(label))}));
}
