// Printable Purchase Request (Appendix 60 layout)
const PRS={};
const prBtn=r=>{PRS[r.id]=r;return `<p><button type="button" class="btn alt" data-print="${r.id}">Print PR form</button></p>`};
function printPR(r){
 const blank=Math.max(0,12-r.items.length);
 const rows=r.items.map(i=>`<tr><td>${esc(i.stockNo)}</td><td>${esc(i.unit)}</td><td>${esc(i.description)}</td><td>${esc(i.quantity)}</td><td class="n">${fmt(i.unitCost)}</td><td class="n">${fmt(i.total)}</td></tr>`).join("")+"<tr><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td></tr>".repeat(blank);
 const sign=t=>`<td class="c"><br><br>______________________<br>${t}</td>`;
 const w=window.open("","_blank");
 if(!w)return alert("Allow pop-ups for this site, then press Print PR form again.");
 w.document.write(`<title>PR ${esc(r.prNo)}</title><style>body{font:12px Arial;margin:0.4in}table{width:100%;border-collapse:collapse}td,th{border:1px solid #000;padding:4px;vertical-align:top}.n{text-align:right}.c{text-align:center;width:33%}h3{text-align:center}@media print{button{display:none}}</style>
 <button onclick="print()">Print</button><p class="n"><i>Appendix 60</i></p><h3>PURCHASE REQUEST</h3>
 <p>Entity Name: <u>${esc(r.entity)}</u> &nbsp; Fund Cluster: <u>${esc(r.fundCluster)}</u></p>
 <table><tr><td>Office/Section: ${esc(r.office)}</td><td>PR No.: ${esc(r.prNo)}<br>Responsibility Center Code: ${esc(r.rcc)}</td><td>Date: ${esc(r.date)}</td></tr></table>
 <table><tr><th>Stock/Property No.</th><th>Unit</th><th>Item Description</th><th>Quantity</th><th>Unit Cost</th><th>Total Cost</th></tr>${rows}<tr><th colspan="5">Total</th><th class="n">${fmt(r.total)}</th></tr></table>
 <table><tr><td>Purpose: ${esc(r.purpose)}</td></tr></table>
 <table><tr>${sign("Funds Available<br>Budget Officer")}${sign("Accountant")}${sign("PCAO")}</tr></table>
 <table><tr>${sign("Requested by:<br>"+esc(r.requesterName))}${sign("Approved by:")}</tr></table>`);
 w.document.close();
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-print]");if(b)printPR(PRS[b.dataset.print])});
