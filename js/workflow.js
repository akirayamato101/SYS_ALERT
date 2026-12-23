const STAFF={bac:"BAC Secretariat",budget:"Budget",accounting:"Accounting",pcao:"PCAO",paro:"PARO",supply:"Supply",cashier:"Cashiering"};
// stage: [label, role, next stage, button, fields]
const STAGES={
 bac:["BAC review","bac","signing","Submit recommendation",[["bacRec","Recommendation",["Recommended","Not recommended"]]]],
 signing:["Budget and Accounting signing",null,null,"Sign",[]],
 pcao:["For PCAO signature","pcao","paro","Sign",[]],
 paro:["For PARO approval","paro","supply_po","Approve",[]],
 supply_po:["Supply: PR and PO","supply","ors","Save",[["prNo","PR No."],["poNo","PO No."],["preDocs","Pre-procurement documents"]]],
 ors:["Budget: ORS","budget","acct_check","Save",[["orsNo","ORS No."]]],
 acct_check:["Accounting check","accounting","delivery","Sign",[]],
 delivery:["For delivery","supply","billing","Mark delivered",[["deliveredDate","Date delivered","date"]]],
 billing:["For billing","supply","voucher","Send to Accounting",[["billingNo","Billing statement No."]]],
 voucher:["Payment voucher","accounting","payment","Sign voucher",[]],
 payment:["For payment","cashier","done","Release payment",[["payType","Type",["Check","LDDAP-ADA"]],["voucherNo","Voucher No."]]],
 done:["Completed"],returned:["Returned"]};
const stageOf=r=>r.stage||({pending:"bac",approved:"done",rejected:"returned"})[r.status];
const mine=(r,role)=>stageOf(r)==="signing"?(role==="budget"&&!r.budgetSigned)||(role==="accounting"&&!r.accountingSigned):STAGES[stageOf(r)][1]===role;
const trail=r=>(r.history||[]).map(h=>`${esc(h.at.slice(0,10))} ${esc(h.role)} (${esc(h.by)}): ${esc(h.action)} ${esc(h.remarks)}`).join("<br>");

const ORDER=["bac","signing","pcao","paro","supply_po","ors","acct_check","delivery","billing","voucher","payment"];
const WHO={bac:"BAC Secretariat",signing:"Budget and Accounting",pcao:"PCAO",paro:"PARO",supply_po:"Supply",ors:"Budget",acct_check:"Accounting",delivery:"Supply",billing:"Supply",voucher:"Accounting",payment:"Cashiering"};
function where(r){
 const s=stageOf(r);
 if(s==="done")return "Step 13: End of transaction";
 if(s==="returned")return "Returned: "+(r.adminNote||"");
 const w=s==="signing"?[!r.budgetSigned&&"Budget",!r.accountingSigned&&"Accounting"].filter(Boolean).join(" and "):WHO[s];
 const no={bac:2,signing:"3 and 4",pcao:5,paro:6,supply_po:7,ors:8,acct_check:9,delivery:10,billing:11,voucher:11,payment:12}[s];
 return `Step ${no}: now with ${w}`;
}
function progress(r){
 const s=stageOf(r),n=s==="done"?ORDER.length:ORDER.indexOf(s);
 const cells=ORDER.map((k,i)=>`<i class="${s==="returned"?"x":i<n?"d":i===n?"c":""}" title="${STAGES[k][0]}"></i>`).join("");
 return `<b>${esc(where(r))}</b><div class="bar">${cells}</div>`;
}
