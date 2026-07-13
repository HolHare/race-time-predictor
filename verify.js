// Core formulas (identical to what the page will use)
function vdotFromRace(distM, timeSec) {
  const t = timeSec / 60;               // minutes
  const v = distM / t;                  // m/min
  const vo2 = -4.60 + 0.182258*v + 0.000104*v*v;
  const pct = 0.8 + 0.1894393*Math.exp(-0.012778*t) + 0.2989558*Math.exp(-0.1932605*t);
  return vo2 / pct;
}
// invert VO2 = -4.60 + 0.182258 v + 0.000104 v^2  for target VO2
function velFromVO2(vo2) {
  const a=0.000104, b=0.182258, c=-4.60 - vo2;
  return (-b + Math.sqrt(b*b - 4*a*c)) / (2*a); // m/min
}
const frac = { E:0.70, M:0.84, T:0.88, I:0.98, R:1.05 };
function paces(vdot){
  const o={};
  for(const k in frac){ const v=velFromVO2(frac[k]*vdot); o[k]=1000/v; } // min/km
  return o;
}
const fmt=m=>{const s=Math.round(m*60);return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;}
// Riegel
const riegel=(t1,d1,d2)=>t1*Math.pow(d2/d1,1.06);

// Reference: 5K in 20:00 -> Daniels VDOT ~ 49.8
let v = vdotFromRace(5000, 20*60);
console.log('5K 20:00 VDOT =', v.toFixed(1), '(Daniels ~49.8)');
let p = paces(v);
console.log('paces/km:', Object.fromEntries(Object.entries(p).map(([k,x])=>[k,fmt(x)])));
console.log('Daniels VDOT50/km ref: E 5:08-5:37, M 4:29, T 4:15, I 3:52, R 3:37');

// Riegel: 5K 20:00 -> marathon
console.log('Riegel 5K20:00 -> Marathon:', fmt(riegel(20*60,5000,42195)/60*60/60), '=>', (riegel(20*60,5000,42195)/60).toFixed(1),'min');
console.log('  (Daniels-equiv marathon for VDOT ~50 ≈ 3:10:49)');

// sanity: 10K 40:00
v = vdotFromRace(10000,40*60);
console.log('10K 40:00 VDOT =', v.toFixed(1),'(ref ~48.3)');
