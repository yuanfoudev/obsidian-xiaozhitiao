'use strict';
const fs=require('node:fs/promises');
const path=require('node:path');
const {t}=require('./i18n');

// XZT-OB-016 Only a complete embed in the exported range can request an
// attachment. Never turn a remote URL, an arbitrary path or raw HTML into src.
function target(token) {
  const wiki=token.startsWith('![[');
  if(!wiki && !token.startsWith('!['))return;
  let link;
  if(wiki) link=token.slice(3,-2).split('|')[0].trim();
  else {
    const start=token.indexOf('](');
    if(start<0)return;
    link=token.slice(start+2,-1).trim().replace(/\s+["'][^"']*["']$/,'');
    if(link.startsWith('<') && link.endsWith('>'))link=link.slice(1,-1);
    try { link=decodeURIComponent(link.replace(/\\([()])/g,'$1')); } catch {return;}
  }
  if(!link || /[:\\?#\x00-\x1f]/.test(link) || link.startsWith('/') || !/\.(png|jpe?g|webp)$/i.test(link))return;
  return link;
}

function inside(base,file) {
  const rel=path.relative(base,file);
  return rel && !path.isAbsolute(rel) && rel.split(path.sep).every(part=>!part.startsWith('.'));
}

async function attachment(app,link,origin) {
  const {vault,metadataCache}=app;
  const resolved=path.posix.join(path.posix.dirname(origin),link);
  if(resolved.startsWith('../'))throw Error('outside');
  const file=/^\.{1,2}\//.test(link) ? vault.getAbstractFileByPath(resolved) :
    metadataCache.getFirstLinkpathDest(link,origin) || vault.getAbstractFileByPath(resolved);
  if(!file?.extension || !/^(png|jpg|jpeg|webp)$/i.test(file.extension))throw Error('missing');
  const root=await fs.realpath(vault.adapter.getBasePath());
  const full=path.resolve(root,file.path);
  if(!inside(root,full))throw Error('outside');
  const real=await fs.realpath(full);
  if(!inside(root,real))throw Error('outside');
  return real;
}

// Check dimensions before asking the browser to allocate decoded pixels.
function dimensions(b) {
  if(b.length>=24 && b.readBigUInt64BE(0)===0x89504e470d0a1a0an && b.toString('ascii',12,16)==='IHDR')
    return [b.readUInt32BE(16),b.readUInt32BE(20),'image/png'];
  if(b.toString('ascii',0,4)==='RIFF' && b.toString('ascii',8,12)==='WEBP') {
    const kind=b.toString('ascii',12,16);
    if(kind==='VP8X' && !(b[20]&2))return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3),'image/webp'];
    if(kind==='VP8 ')return [b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383,'image/webp'];
    if(kind==='VP8L')return [1+(b.readUInt16LE(21)&16383),1+((b.readUIntLE(22,3)>>6)&16383),'image/webp'];
  }
  if(b[0]===255 && b[1]===216) {
    let i=2;
    while(i<b.length && b[i++]===255) {
      while(b[i]===255)i++;
      const id=b[i++], len=b.readUInt16BE(i);
      if(len<2 || id===218)break;
      if([192,193,194,195].includes(id))return [b.readUInt16BE(i+5),b.readUInt16BE(i+3),'image/jpeg'];
      i+=len;
    }
  }
  throw Error('unsupported');
}

async function decode(file,budget) {
  const stat=await fs.stat(file);
  if(!stat.isFile() || stat.size>16*1024*1024)throw Error('size');
  const bytes=await fs.readFile(file);
  const [w,h,type]=dimensions(bytes);
  if(!w || !h || w*h>24000000 || w*h>budget || Math.max(w,h)>32768)throw Error('size');
  const image=await createImageBitmap(new Blob([bytes],{type}));
  if(image.width*image.height!==w*h) {
    image.close();
    throw Error('unexpected image size');
  }
  return image;
}

async function loadImages(source,app,load=decode) {
  if(!source.attachments?.length)return source;
  const images=new Map(), cache=new Map();
  const excerpts=[...(source.excerpts||[source.text])];
  let budget=48000000, failed=false;
  for(const {key,link} of source.attachments) {
    try {
      const file=await attachment(app,link,source.origin);
      if(!cache.has(file)) {
        const image=await load(file,budget);
        budget-=image.width*image.height;
        cache.set(file,image);
      }
      images.set(key,cache.get(file));
    } catch {
      const index=excerpts.findIndex(s=>s.includes(key));
      if(index>=0)excerpts[index]=excerpts[index].replace(key,t('〔嵌入内容〕'));
      failed=true;
    }
  }
  const warning=[source.warning,failed?t('部分本地图片缺失、过大或无法读取，已用占位符代替。'):''].filter(Boolean).join(' ');
  return {...source,text:excerpts.join('\n\n'),excerpts,warning,images,attachments:undefined};
}

function releaseImages(source) {
  if(!source.images)return;
  for(const image of new Set(source.images.values()))image.close();
  source.images.clear();
}

function placeImages(blocks,images,theme) {
  if(!images?.size)return;
  for(const [i,b] of blocks.entries()) {
    const image=images.get(b.text);
    if(!image)continue;
    const scale=Math.min((1080-2*theme.x)/image.width,(theme.unsignedBottom-theme.top-(b.leading?.height||0)-1)/image.height);
    const w=image.width*scale,h=image.height*scale;
    Object.assign(b,{kind:'body',lines:[''],continuation:false,
      style:{...theme.styles.body,height:Math.ceil(h),pad:0},
      paint(ctx,line){ctx.drawImage(image,(1080-w)/2,line.y,w,h);}
    });
    if(blocks[i+1])blocks[i+1].continuation=false;
  }
}
module.exports={target,dimensions,attachment,loadImages,placeImages,releaseImages};
