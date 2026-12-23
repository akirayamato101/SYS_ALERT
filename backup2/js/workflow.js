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
