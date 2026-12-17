const test=require('node:test');
const assert=require('node:assert/strict');
const {snapshot}=require('../obsidian/selection');
const raw='不应复制的首段\n只取这一段\n不应复制的尾段';
const from=raw.indexOf('只'), to=raw.indexOf('\n不应');
const editor={getValue:()=>raw,somethingSelected:()=>true,listSelections:()=>[{anchor:to,head:from}],posToOffset:p=>p};
const view={editor,file:{basename:'标题'},getMode:()=>'source'};
test('menu snapshot survives loss of selection and never falls back',()=>{
  const chosen=snapshot(view,'selection');
  assert.equal(chosen.text,'只取这一段');
  assert.equal(chosen.selection,true);
  const empty={...view,editor:{...editor,somethingSelected:()=>false}};
  assert.throws(()=>snapshot(empty,'selection'),/选中/);
  assert.equal(snapshot(view,'note').text,raw);
  assert.equal(chosen.text,'只取这一段');
});
test('empty multiple ranges cannot copy the rest of a note',()=>{
  assert.throws(()=>snapshot({...view,editor:{...editor,listSelections:()=>[]}},'selection'),/选中/);
});
test('nested labels, multiline and reference syntax never reveal link destinations',()=>{
  const {input}=require('../obsidian/support');
  for(const raw of ['[公开 [标签]](https://私密)','[公开](\nhttps://私密\n)','[公开][id]\n[id]: https://私密','[公开][id]\n[id]:\n  https://私密']){
    assert.match(input(raw).text,/公开/);
    assert.doesNotMatch(input(raw).text,/私密/);
    const from=raw.indexOf('私密');
    assert.throws(()=>input(raw,[{from,to:from+2}]),/正文/);
  }
});
test('multiline labels and quoted parentheses are not link destinations',()=>{
  const {input}=require('../obsidian/support');
  for(const raw of ['[公\n开](https://私密)','[公开](<https://a/)私密>)','[公开](url "title )私密")']){
    assert.doesNotMatch(input(raw).text,/私密/);
    const from=raw.indexOf('私密');
    assert.throws(()=>input(raw,[{from,to:from+2}]),/正文/);
  }
});
test('表格内嵌图片和转义标签不会带出链接地址，单选数据行提示不完整',()=>{
  const {input}=require('../obsidian/support');
  for(const value of ['[![x](secret.png)](target)','[a\\]b](https://secret.example)']){
    const raw='名称|数字\n---|---\n'+value+'|B';
    assert.doesNotMatch(input(raw).text,/secret|target/);
    const from=raw.indexOf('secret');
    try {assert.doesNotMatch(input(raw,[{from,to:from+6}]).text,/secret/);}
    catch(e){assert.match(e.message,/没有可排版/);}
  }
  assert.match(input('C|D\n---|---\nA|B',[{from:12,to:15}]).warning,/不完整/);
});
