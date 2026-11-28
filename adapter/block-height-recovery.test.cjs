'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
test('empty indexed block height uses the node and recovers when indexing catches up',async()=>{
 const originalFetch=global.fetch, originalNow=Date.now;
 const hash='a'.repeat(64), height=979419;
 let now=originalNow(), indexed=false, requests=0;
 Date.now=()=>now;
 global.fetch=async url=>{
  if(url===`https://api.haskoin.com/bch/block/height/${height}`){requests++;return Response.json(indexed?[{hash,height}]:[]);}
  if(url===`https://explorer.selene.cash/api/v1/block/${height}`)return Response.json({hash,height,time:1795908026,size:1000,bits:'18022957',tx:['b'.repeat(64)],stats:{subsidy:3.125,totalfee:0.001}});
  throw Error('Unexpected request: '+url);
 };
 try {
  const provider=require('./bch-provider.cjs');
  assert.equal(await provider.api('/api/block-height/'+height),hash);
  indexed=true;now+=31000;
  assert.equal(await provider.api('/api/block-height/'+height),hash);
  assert.equal(requests,2,'index must recover without retaining an empty five-minute entry');
 }finally{global.fetch=originalFetch;Date.now=originalNow;}
});
