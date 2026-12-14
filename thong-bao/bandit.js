/* Mô hình KDD 2020, ví dụ giáo dục. Tất cả điểm dùng số thập phân. */
(function (root) {
  'use strict';
  // Mỗi hàng là số lượt và số kết quả tốt của cùng một chính sách.
  function estimate(history, sigma=100000) {
    if (!(sigma >= 0 && Number.isFinite(sigma))) throw RangeError('sigma');
    const pair=[0,1].map(()=>({w:0,w2:0,wr:0})); let N=0, R=0;
    for (const {p,chosen,count,success,eligible=true,mature=true} of history) {
      if (!eligible || !mature || !Number.isFinite(p) || p<.005 || p>.995) continue;
      if(!Number.isSafeInteger(count)||!Number.isSafeInteger(success)||success>count||success<0)throw RangeError('counts');
      const g=pair[chosen?0:1], w=1/(chosen?p:1-p);
      g.w+=count*w; g.w2+=count*w*w; g.wr+=success*w; N+=count;R+=success;
    }
    const prior=N?R/N:0;
    for(const g of pair) {
      g.n=g.w2?g.w*g.w/g.w2:0;
      g.mean=g.w?g.wr/g.w:0;
      g.u=g.n?(g.n*g.mean+sigma*prior)/(g.n+sigma):prior;
    }
    const [plus,minus]=pair, ok=plus.n>0&&minus.n>0&&minus.u>0;
    return {plus,minus,prior,count:N,score:ok?(plus.u-minus.u)/minus.u:0,ok};
  }
  const example=[
    {p:.75,chosen:true,count:75000,success:15150},
    {p:.75,chosen:false,count:25000,success:5000},
    {p:.25,chosen:true,count:25000,success:2550},
    {p:.25,chosen:false,count:75000,success:7500}
  ];
  function policy(options,{temp=.0025,penalty=.017,halfLife=15,skip=false}={}) {
    if(!(temp>=0&&halfLife>0&&penalty>=0&&[temp,penalty,halfLife].every(Number.isFinite)))throw RangeError('parameters');
    const rows=options.map(a=>{
      if(!Number.isFinite(a.score)||!(a.days==null||a.days>=0))throw RangeError('score or days');
      const cost=a.days==null?0:penalty*Math.pow(2,-a.days/halfLife);
      return {...a,cost,adjusted:a.score-cost,active:!skip&&a.eligible!==false,prob:0};
    });
    const live=rows.filter(a=>a.active);
    if(!live.length)return rows;
    const max=Math.max(...live.map(a=>a.adjusted));
    let sum=0;
    for(const a of live) sum+=a.prob=temp===0?Number(a.adjusted===max):Math.exp((a.adjusted-max)/temp);
    live.forEach(a=>a.prob/=sum);
    return rows;
  }
  function draw(rows,rand=Math.random){
    const live=rows.filter(r=>r.prob>0);let u=rand();
    for(const a of live)if((u-=a.prob)<0)return a;
    return live.at(-1)||null;
  }
  const engine={estimate,policy,draw,example};
  if(typeof module!=='undefined')module.exports=engine;else root.ReminderModel=engine;
})(globalThis);
