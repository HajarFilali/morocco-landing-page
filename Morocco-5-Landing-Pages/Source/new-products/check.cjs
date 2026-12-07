const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {normalizePhone,validate,buildMessage}=require('./shared/order.js');
const products=require('./product-data.cjs');
const valid={quantity:'2',fullName:'Client Test',phone:'0612345678',city:'Casablanca',address:'',notes:''};
for(const phone of ['0612345678','06 12 34 56 78','+212612345678','00212612345678','212612345678','٠٦١٢٣٤٥٦٧٨','۰۶۱۲۳۴۵۶۷۸'])assert.equal(normalizePhone(phone),'+212612345678');
for(const phone of ['123','061234567890','+33612345678','06abc12345678','++212612345678'])assert.equal(normalizePhone(phone),'');
for(const ar of [false,true]){
 assert.deepEqual(validate(valid,ar),{});
 assert.equal(Object.keys(validate({...valid,fullName:'',phone:'123',city:'',quantity:'4'},ar)).length,4);
 assert.ok(validate({...valid,address:'a'.repeat(181)},ar).address);
 assert.ok(validate({...valid,notes:'a'.repeat(501)},ar).notes);
 const msg=buildMessage({...valid,notes:'لا ترسل تلقائياً / test & details'},'Product · 300 ml',ar);
 assert.ok(msg.includes('+212612345678'));
 assert.ok(msg.includes('Product · 300 ml'));
 assert.ok(msg.includes(ar?'للتأكيد':'à confirmer'));
 assert.ok(!msg.includes('undefined'));
 assert.equal(decodeURIComponent(encodeURIComponent(msg)),msg);
}
new vm.Script(fs.readFileSync(path.join(__dirname,'shared/order.js'),'utf8'));
// Parse CSS with the existing read-only workspace dependency; no installation is needed.
const postcss=require('../Crystal/node_modules/postcss');
postcss.parse(fs.readFileSync(path.join(__dirname,'shared/styles.css'),'utf8'));
const pages=[];
for(const p of products){for(const lang of ['fr','ar']){
 const file=path.join(__dirname,p.slug,'dist',lang==='ar'?'ar/index.html':'index.html');
 const html=fs.readFileSync(file,'utf8');
 assert.ok(html.includes(`<html lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}"`));
 assert.ok(html.includes('class="sticky-order"'));
 assert.ok(html.includes('id="order-dialog"'));
 assert.ok(html.includes('id="inline-form"'));
 assert.ok(html.includes('id="modal-form"'));
 const config=JSON.parse(html.match(/<script id="order-config" type="application\/json">([\s\S]+?)<\/script>/)[1]);
 assert.equal(config.seller,'212662203950');assert.equal(config.lang,lang);
 assert.equal(config.quantityLabels.length,3);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(ids.length,new Set(ids).size,'Duplicate IDs: '+file);
 for(const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  const ref=match[1];
  if(ref.startsWith('#'))assert.ok(ids.includes(ref.slice(1)),'Missing anchor '+ref);
  else if(!/^(https:|tel:)/.test(ref))assert.ok(fs.existsSync(path.resolve(path.dirname(file),ref)),'Missing asset '+ref);
 }
 for(const match of html.matchAll(/(?:for|aria-controls|aria-labelledby|aria-describedby)="([^"]+)"/g))for(const id of match[1].split(' '))assert.ok(ids.includes(id),'Broken association: '+id);
 const message=buildMessage(valid,config.product,lang==='ar');
 assert.ok(message.includes(config.product));
 pages.push({product:p.slug,lang,bytes:Buffer.byteLength(html),assetsAndAnchors:'passed',formAssociations:'passed',orderPayload:'passed'});
}}
const result={date:new Date().toISOString(),pages,orderLogic:'passed',javascriptSyntax:'passed',cssSyntax:'passed',browserVisualReview:'deferred — user requested no disturbance during client meeting',browserInteractionPerformed:false,existingProteinPage:'KLERMA replaces A PROTEIN in the original project; standalone KLERMA draft archived',deployed:false};
fs.writeFileSync(path.join(__dirname,'verification.json'),JSON.stringify(result,null,2));
console.log('All '+pages.length+' bilingual outputs passed asset, anchor, form, syntax and order-model checks. Browser visual review is deferred.');
