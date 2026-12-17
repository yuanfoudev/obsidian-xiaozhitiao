'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {tmpdir}=require('node:os');
const {join}=require('node:path');
const {snapshot}=require('../obsidian/selection');
const {input}=require('../obsidian/support');
const {loadImages,dimensions,placeImages}=require('../obsidian/images');

const origin='notes/test.md';
test('only complete selected local embeds survive privacy filtering',()=>{
  const raw='---\nx: ![[meta.jpg]]\n---\n%%![[hidden.jpg]]%%\n![[a.png|400]]\n![x](../pic%20b.webp)\n![[c.jpg]]';
  const s=input(raw,undefined,origin);
  assert.deepEqual(s.attachments.map(a=>a.link),['a.png','../pic b.webp','c.jpg']);
  const start=raw.indexOf('![[a');
  const part=input(raw,[{from:start,to:raw.indexOf('400')}],origin);
  assert.equal(part.attachments,undefined);
  assert.ok(part.warning && !part.text.includes('a.png'));
  assert.equal(input(raw,[{from:start,to:raw.indexOf('\n![x]')}],origin).attachments.length,1);
});
test('external, code, table, private links and non-image embeds never request files',()=>{
  for(const raw of ['![](https://site/a.jpg)','![](file:///a.jpg)','![](%2Ftmp/a.png)','![[x.pdf]]',
    '![[note]]','![[a.svg]]','[![x](foo.png)](hidden)','a|b\n---|---\n![[a.png]]|b',
    '\x60![[a.png]]\x60','~~~\n![[a.png]]\n~~~']){
    const s=input(raw,undefined,origin);
    assert.ok(s.warning);assert.equal(s.attachments,undefined);
  }
});
test('real paths stay inside vault and repeated images decode once',async t=>{
  const dir=await fs.mkdtemp(join(tmpdir(),'xzt55-'));
  t.after(()=>fs.rm(dir,{recursive:true,force:true}));
  const root=join(dir,'vault');
  await fs.mkdir(root);
  await fs.writeFile(join(root,'a.png'),'fixture');
  await fs.writeFile(join(dir,'outside.png'),'private');
  await fs.symlink(join(dir,'outside.png'),join(root,'escape.png'));
  const get=path=>({path,extension:'png'});
  const app={metadataCache:{getFirstLinkpathDest:get},vault:{getAbstractFileByPath:get,adapter:{getBasePath:()=>root}}};
  let calls=0;
  const s=await loadImages(input('![[a.png]]\n![](../a.png)\n![[escape.png]]\n![](../../outside.png)\n![[missing.png]]',undefined,origin),app,async file=>{
    calls++;assert.equal(file,await fs.realpath(join(root,'a.png')));return {width:320,height:200};
  });
  assert.equal(calls,1);assert.equal(s.images.size,2);assert.match(s.warning,/本地/);
  assert.equal(s.text.match(/〔嵌入内容〕/g).length,3);
});
test('preflight rejects invalid data and detects huge PNG before decoding',()=>{
  assert.throws(()=>dimensions(Buffer.from('<svg/>')));
  const b=Buffer.from('89504e470d0a1a0a0000000d494844520000ffff0000ffff','hex');
  assert.deepEqual(dimensions(b),[65535,65535,'image/png']);
});
test('portrait image stays on one page with correct proportions and centered',()=>{
  const blocks=[{text:'pic',kind:'body'}];
  placeImages(blocks,new Map([['pic',{width:100,height:500}]]),{x:60,top:100,unsignedBottom:900,styles:{body:{gap:18}}});
  let box;
  blocks[0].paint({drawImage(img,...args){box=args;}},{y:100});
  const [x,y,w,h]=box;assert.ok(h<=800);assert.equal(w*5,h);assert.equal(2*x+w,1080);assert.equal(y,100);
});
test('disjoint ranges omit intervening private image and use document order',()=>{
  const raw='first\n![[hidden.png]]\nlast';
  const editor={getValue:()=>raw,somethingSelected:()=>true,posToOffset:n=>n,listSelections:()=>[{anchor:raw.length,head:raw.length-4},{anchor:0,head:5}]};
  const s=snapshot({editor,file:{path:origin},getMode:()=>'source'},'copy');
  assert.equal(s.text,'first\n\nlast');assert.equal(s.attachments,undefined);
});
