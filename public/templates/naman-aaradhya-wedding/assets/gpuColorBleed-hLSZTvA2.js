import{in as e}from"./index-BGVs_WMX.js";import{n as t,t as n}from"./vanillaGpuHelpers-B35GvXDZ.js";var r=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,i=`struct BleedParams{w:u32,h:u32,r:u32,hLim:u32}
@group(0) @binding(0) var<uniform> B:BleedParams;
@group(0) @binding(1) var whiteTex:texture_2d<f32>;@group(0) @binding(2) var blackTex:texture_2d<f32>;
@group(0) @binding(3) var<storage,read_write> rawOut:array<u32>;@group(0) @binding(4) var<storage,read_write> hSeedOut:array<u32>;
@group(0) @binding(5) var<storage,read> rawIn:array<u32>;@group(0) @binding(6) var<storage,read> hSeedIn:array<u32>;
@compute @workgroup_size(64,1) fn classifyMain(@builtin(global_invocation_id) gid:vec3u){
let x=gid.x;let y=gid.y;if(x>=B.w||y>=B.hLim){return;}
let wv=vec4u(textureLoad(whiteTex,vec2i(i32(x),i32(y)),0)*255.0+0.5);
let bv=vec4u(textureLoad(blackTex,vec2i(i32(x),i32(y)),0)*255.0+0.5);
var res=0u;if(wv.a>=128u){if(wv.r>=bv.r+128u&&wv.g>=bv.g+128u&&wv.b>=bv.b+128u){res=2u;}else{res=bv.r|(bv.g<<8u)|(bv.b<<16u)|(255u<<24u);}}
rawOut[y*B.w+x]=res;}
var<workgroup> hwRaw:array<u32,64>;var<workgroup> hm0:atomic<u32>;var<workgroup> hm1:atomic<u32>;
var<workgroup> hsm0:atomic<u32>;var<workgroup> hsm1:atomic<u32>;var<workgroup> hu0:u32;var<workgroup> hu1:u32;
@compute @workgroup_size(64,1) fn horizMain(@builtin(workgroup_id) wid:vec3u,@builtin(local_invocation_index) lid:u32){
let y=wid.y;if(y>=B.hLim){return;}
let bx=wid.x*64u;let x=bx+lid;let row=y*B.w;let valid=x<B.w;
let r0=select(0u,rawOut[row+x],valid);hwRaw[lid]=r0;
if(r0!=0u){if(lid<32u){atomicOr(&hm0,1u<<lid);}else{atomicOr(&hm1,1u<<(lid-32u));}}
workgroupBarrier();if(lid==0u){hu0=atomicLoad(&hm0);hu1=atomicLoad(&hm1);}
let bm0=workgroupUniformLoad(&hu0);let bm1=workgroupUniformLoad(&hu1);
let tileHasInk=(bm0|bm1)!=0u;var leftSeed=0u;
if(bx>0u&&(bm0&1u)==0u){
let firstInk=select(0u,select(32u+firstTrailingBit(bm1),firstTrailingBit(bm0),bm0!=0u),tileHasInk);
let minSx=select(0,max(0,i32(bx)-i32(firstInk)),tileHasInk);var sb=i32(bx)-64;
loop{if(lid==0u){atomicStore(&hsm0,0u);atomicStore(&hsm1,0u);}workgroupBarrier();
let sx=sb+i32(lid);if(sx>=minSx){let rv=rawOut[row+u32(sx)];if(rv!=0u){if(lid<32u){atomicOr(&hsm0,1u<<lid);}else{atomicOr(&hsm1,1u<<(lid-32u));}}}
workgroupBarrier();if(lid==0u){hu0=atomicLoad(&hsm0);hu1=atomicLoad(&hsm1);}let c0=workgroupUniformLoad(&hu0);let c1=workgroupUniformLoad(&hu1);
if((c0|c1)!=0u){let bestLid=select(firstLeadingBit(c0),32u+firstLeadingBit(c1),c1!=0u);let sxu=u32(sb+i32(bestLid));let rv=rawOut[row+sxu];leftSeed=sxu|(select(2u,1u,(rv>>24u)!=0u)<<30u);break;}
if(sb<=minSx){break;}sb-=64;}}
var rightSeed=0u;let lastInk=select(0u,select(firstLeadingBit(bm0),32u+firstLeadingBit(bm1),bm1!=0u),tileHasInk);
if(bx+64u<B.w&&(bm1&0x80000000u)==0u&&(!tileHasInk||lastInk<62u)){
let maxRx=select(B.w-1u,min(B.w-1u,bx+125u-lastInk),tileHasInk);var sb=bx+64u;
loop{if(lid==0u){atomicStore(&hsm0,0u);atomicStore(&hsm1,0u);}workgroupBarrier();
let rx=sb+lid;if(rx<=maxRx){let rv=rawOut[row+rx];if(rv!=0u){if(lid<32u){atomicOr(&hsm0,1u<<lid);}else{atomicOr(&hsm1,1u<<(lid-32u));}}}
workgroupBarrier();if(lid==0u){hu0=atomicLoad(&hsm0);hu1=atomicLoad(&hsm1);}let c0=workgroupUniformLoad(&hu0);let c1=workgroupUniformLoad(&hu1);
if((c0|c1)!=0u){let bestLid=select(32u+firstTrailingBit(c1),firstTrailingBit(c0),c0!=0u);let rxu=sb+bestLid;let rv=rawOut[row+rxu];rightSeed=rxu|(select(2u,1u,(rv>>24u)!=0u)<<30u);break;}
if(sb+63u>=maxRx){break;}sb+=64u;}}
if(!valid){return;}
if(r0!=0u){hSeedOut[row+x]=x|(select(2u,1u,(r0>>24u)!=0u)<<30u);return;}
var loL=0u;var hiL=0u;var loR=0u;var hiR=0u;
if(lid<32u){loL=bm0&((1u<<lid)-1u);loR=bm0&select((~1u)<<lid,0u,lid==31u);hiR=bm1;}else{let s=lid-32u;loL=bm0;hiL=bm1&((1u<<s)-1u);hiR=bm1&select((~1u)<<s,0u,s==31u);}
var leftV=leftSeed;if((loL|hiL)!=0u){let llid=select(firstLeadingBit(loL),32u+firstLeadingBit(hiL),hiL!=0u);let rv=hwRaw[llid];leftV=(bx+llid)|(select(2u,1u,(rv>>24u)!=0u)<<30u);}
var rightV=rightSeed;if((loR|hiR)!=0u){let rlid=select(32u+firstTrailingBit(hiR),firstTrailingBit(loR),loR!=0u);let rv=hwRaw[rlid];rightV=(bx+rlid)|(select(2u,1u,(rv>>24u)!=0u)<<30u);}
let dL=select(0xffffffffu,x-(leftV&0x3fffffffu),leftV!=0u);let dR=select(0xffffffffu,(rightV&0x3fffffffu)-x,rightV!=0u);
hSeedOut[row+x]=select(rightV,leftV,dL<=dR);}
@vertex fn bleedVert(@builtin(vertex_index) vid:u32)->@builtin(position) vec4f{let x=f32((vid<<1u)&2u);let y=f32(vid&2u);return vec4f(x*2.0-1.0,1.0-y*2.0,0.0,1.0);}
@fragment fn bleedResolveFrag(@builtin(position) pos:vec4f)->@location(0) vec4f{
let x=u32(pos.x);let y=u32(pos.y);if(x>=B.w||y>=B.hLim){return vec4f(0.0);}
let idx=y*B.w+x;let r0=rawIn[idx];var rgba=0u;
if(r0!=0u){rgba=select(0u,r0,(r0>>24u)!=0u);}else{
let r=min(B.r,max(y,B.hLim-1u-y));var bestD2=0x7fffffffu;var bestSeed=0u;var bestSy=0u;
let hs0=hSeedIn[idx];if(hs0!=0u){let sx=hs0&0x3fffffffu;let dx=i32(sx)-i32(x);bestD2=u32(dx*dx);bestSeed=hs0;bestSy=y;}
for(var d=1u;d<=r;d++){let d2min=d*d;if(d2min>=bestD2){break;}
if(y>=d){let sy=y-d;let hs=hSeedIn[sy*B.w+x];if(hs!=0u){let sx=hs&0x3fffffffu;let dx=i32(sx)-i32(x);let d2=u32(dx*dx)+d2min;if(d2<bestD2){bestD2=d2;bestSeed=hs;bestSy=sy;}}}
if(y+d<B.hLim){let sy=y+d;let hs=hSeedIn[sy*B.w+x];if(hs!=0u){let sx=hs&0x3fffffffu;let dx=i32(sx)-i32(x);let d2=u32(dx*dx)+d2min;if(d2<bestD2){bestD2=d2;bestSeed=hs;bestSy=sy;}}}}
if((bestSeed>>30u)==1u){rgba=rawIn[bestSy*B.w+(bestSeed&0x3fffffffu)];}}
if((rgba>>24u)==0u){return vec4f(0.0);}
let c=vec3f(f32(rgba&255u),f32((rgba>>8u)&255u),f32((rgba>>16u)&255u))*(1.0/255.0);
let lin=select(c*(1.0/12.92),pow((c+0.055)*(1.0/1.055),vec3f(2.4)),c>vec3f(0.04045));return vec4f(lin,1.0);}
`,a=new WeakMap,o=new WeakMap;function s(e){let t=e.createShaderModule({label:`ultra-text color bleed`,code:i}),n=`auto`,r=`auto`,o=`auto`,s=`auto`,c=`auto`,l=`auto`;if(typeof e.createBindGroupLayout==`function`&&typeof e.createPipelineLayout==`function`){let t=e=>({binding:0,visibility:e,buffer:{type:`uniform`,minBindingSize:16}}),i=e=>({binding:e,visibility:4,texture:{sampleType:`unfilterable-float`,viewDimension:`2d`}});n=e.createBindGroupLayout({entries:[t(4),i(1),i(2),{binding:3,visibility:4,buffer:{type:`storage`}}]}),s=e.createPipelineLayout({bindGroupLayouts:[n]}),r=e.createBindGroupLayout({entries:[t(4),{binding:3,visibility:4,buffer:{type:`storage`}},{binding:4,visibility:4,buffer:{type:`storage`}}]}),c=e.createPipelineLayout({bindGroupLayouts:[r]}),o=e.createBindGroupLayout({entries:[t(2),{binding:5,visibility:2,buffer:{type:`read-only-storage`}},{binding:6,visibility:2,buffer:{type:`read-only-storage`}}]}),l=e.createPipelineLayout({bindGroupLayouts:[o]})}return{classifyDesc:{layout:s,compute:{module:t,entryPoint:`classifyMain`}},horizDesc:{layout:c,compute:{module:t,entryPoint:`horizMain`}},resolveDesc:{layout:l,vertex:{module:t,entryPoint:`bleedVert`},fragment:{module:t,entryPoint:`bleedResolveFrag`,targets:[{format:`rgba8unorm-srgb`}]}},finish:(t,i,s)=>{let c={classify:t,horiz:i,resolve:s,classifyLayout:n===`auto`?t.getBindGroupLayout(0):n,horizLayout:r===`auto`?i.getBindGroupLayout(0):r,resolveLayout:o===`auto`?s.getBindGroupLayout(0):o};return a.set(e,c),c}}}function c(e){let t=a.get(e);if(t)return t;let n=s(e);return n.finish(e.createComputePipeline(n.classifyDesc),e.createComputePipeline(n.horizDesc),e.createRenderPipeline(n.resolveDesc))}function l(e){return a.has(e)}function u(e){if(a.has(e)||typeof e.createComputePipelineAsync!=`function`||typeof e.createRenderPipelineAsync!=`function`)return Promise.resolve();let t=o.get(e);if(t)return t.then(()=>void 0);let n=s(e),r=Promise.all([e.createComputePipelineAsync(n.classifyDesc),e.createComputePipelineAsync(n.horizDesc),e.createRenderPipelineAsync(n.resolveDesc)]).then(([t,r,i])=>(o.delete(e),n.finish(t,r,i)),t=>{throw o.get(e)===r&&o.delete(e),t});return o.set(e,r),r.catch(()=>void 0),r.then(()=>void 0)}function d(e,t,n,i){let a=-1;if(r&&!(e.byteOffset&3)){let t=new Int32Array(e.buffer,e.byteOffset,e.byteLength>>>2);for(let e=t.length-1;e>=0;e--)if(t[e]<0){a=e;break}}else for(let r=t*n-1;r>=0;r--)if(e[r*4+3]>=128){a=r;break}if(a<0)return 0;let o=Math.floor(a/t);return n<=512||n-(o+1)<=256?n:Math.min(n,o+1+Math.max(i*4,128))}function f(e,r,i,a,o,s){let{width:l,height:u,pxRange:f,white:p,black:m}=i,h=d(p,l,u,f),g=n(),_=t(),v=c(e),y=a.uploadTexture(l,u,`rgba8unorm`,_.TEXTURE_BINDING|_.COPY_DST);o.push(y);let b=a.uploadTexture(l,u,`rgba8unorm`,_.TEXTURE_BINDING|_.COPY_DST);o.push(b);let x=l*u*4,S=a.buffer(x,g.STORAGE);o.push(S);let C=a.buffer(x,g.STORAGE);o.push(C);let w=a.ringAlloc(16,g.UNIFORM|g.COPY_DST),T=Math.max(l,h);e.queue.writeBuffer(w.buffer,w.offset,new Uint32Array([l,u,T,h])),h>0&&(e.queue.writeTexture({texture:y},p,{offset:0,bytesPerRow:l*4,rowsPerImage:h},[l,h]),e.queue.writeTexture({texture:b},m,{offset:0,bytesPerRow:l*4,rowsPerImage:h},[l,h]));let E={buffer:w.buffer,offset:w.offset,size:16},D={buffer:S,offset:0,size:x},O={buffer:C,offset:0,size:x},k=r.beginComputePass(),A=Math.ceil(l/64);k.setPipeline(v.classify),k.setBindGroup(0,e.createBindGroup({layout:v.classifyLayout,entries:[{binding:0,resource:E},{binding:1,resource:y.createView()},{binding:2,resource:b.createView()},{binding:3,resource:D}]})),k.dispatchWorkgroups(A,Math.max(1,h)),k.setPipeline(v.horiz),k.setBindGroup(0,e.createBindGroup({layout:v.horizLayout,entries:[{binding:0,resource:E},{binding:3,resource:D},{binding:4,resource:O}]})),k.dispatchWorkgroups(A,Math.max(1,h)),k.end();let j=r.beginRenderPass({colorAttachments:[{view:s.createView({baseMipLevel:0,mipLevelCount:1}),loadOp:`clear`,storeOp:`store`}]});j.setPipeline(v.resolve),j.setBindGroup(0,e.createBindGroup({layout:v.resolveLayout,entries:[{binding:0,resource:E},{binding:5,resource:D},{binding:6,resource:O}]})),j.draw(3),j.end()}function p(n,r,i,a,o,s){let{width:c,height:l}=i,u=t(),d=e(c,l,s!==void 0),p=n.createTexture({size:[c,l],mipLevelCount:d,format:`rgba8unorm-srgb`,usage:u.TEXTURE_BINDING|u.COPY_DST|u.COPY_SRC|u.RENDER_ATTACHMENT});try{return f(n,r,i,a,o,p),s?.encodeMipmapChain(n,r,p,d,`rgba8unorm-srgb`),p}catch(e){throw p.destroy(),e}}function m(e,n,r,i,a,o,s,c,l,u){let{width:d,height:p}=r,m=t(),h=i.uploadTexture(d,p,`rgba8unorm-srgb`,m.COPY_SRC|m.RENDER_ATTACHMENT);a.push(h),f(e,n,r,i,a,h);for(let e of l)n.copyTextureToTexture({texture:h,origin:[0,e.top-c]},{texture:o,origin:[e.x,e.y-s]},[e.width,e.height]);let g=o.mipLevelCount??1;g>1&&u?.encodeMipmapChain(e,n,o,g,`rgba8unorm-srgb`)}export{i as COLOR_BLEED_WGSL,p as encodeGpuColorBleed,m as encodeGpuColorBleedPatch,l as hasDeviceBleedPipelines,u as prepareBleedPipelinesAsync};