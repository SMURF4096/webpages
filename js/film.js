{
/* ---------------------------------------------------------------------------
   One film, one continuous map from scroll distance to frame.
   MAP rows are [distance in % of screen height, frame]. Both columns must rise:
   a repeated frame would feel stuck, a large step over a short distance jumps.
   KEYS holds the four corners of each real surface, traced through the footage
   as [frame, x,y (top left), x,y (top right), x,y (bottom right), x,y (bottom left)]
   in 1920 x 1080 picture coordinates. Add ?frames to the address for a counter.
   The film in img/film was packed from img/background; if a picture there changes, the film must be packed again.
--------------------------------------------------------------------------- */
const MAP = [[0,1],[35,15],[150,46],[180,58],[296,100],[308,106],[548,141],[564,153],[682,245],[776,318],[930,368],[948,382],[1066,402],[1088,419],[1406,508],[1438,530],[1579,640],[1704,738],[1726,755],[1848,779],[1874,792],[2013,900],[2083,948],[2164,963],[2188,985],[2242,1035],[2264,1055],[2334,1068],[2374,1079]];
const JUMP = {expertise:34, bim:68, systems:111, team:345, mep:394, timeline:422, cctv:765, clients:956, contact:1064};   // the frame each menu link opens on
const KEYS = {"hero":[[1,1290.0,330.0,1800.0,193.0,1800.0,889.0,1290.0,819.0],[4,1275.9,331.6,1776.1,197.9,1775.7,884.2,1276.0,817.5],[7,1260.4,333.2,1750.7,203.1,1750.1,879.4,1260.4,816.1],[10,1243.3,335.0,1723.4,208.7,1722.9,874.5,1243.6,814.1],[13,1225.1,336.3,1695.5,214.0,1695.3,870.6,1225.1,812.2],[16,1206.8,337.6,1668.5,218.7,1668.4,866.9,1207.0,810.4],[19,1186.8,339.1,1639.7,223.5,1639.6,862.9,1186.4,809.4],[22,1166.4,340.8,1611.9,227.6,1611.4,858.8,1166.3,808.5],[25,1144.4,342.6,1582.3,231.9,1581.6,854.9,1144.3,807.6],[28,1121.2,343.7,1552.1,236.4,1551.4,851.6,1121.2,805.7],[31,1098.5,344.5,1522.8,240.5,1522.6,849.2,1098.2,803.8],[34,1073.3,345.7,1491.8,244.6,1491.5,845.7,1072.9,802.9],[37,1048.6,347.2,1461.7,247.8,1461.4,842.7,1048.0,803.1],[40,1021.9,348.5,1430.1,251.1,1429.5,839.8,1021.3,802.8],[43,994.4,349.3,1397.5,254.2,1397.4,838.0,993.7,802.4],[46,967.5,350.5,1367.1,256.4,1366.8,836.4,967.0,801.8],[49,938.0,351.3,1332.3,258.6,1332.4,833.9,937.4,801.6],[52,909.5,351.8,1301.8,261.0,1302.1,831.7,908.6,801.1],[55,875.6,351.5,1266.4,263.3,1266.3,829.9,874.2,801.0],[56,865.8,351.3,1256.9,264.3,1256.9,829.6,864.1,801.1]],
  "bim":[[50,948.5,437.8,1208.1,382.6,1233.8,830.4,948.1,730.4],[53,917.6,439.0,1175.9,384.6,1200.6,827.9,917.5,732.7],[56,888.0,439.7,1145.2,386.1,1169.3,826.6,888.0,733.8],[59,856.3,440.0,1112.6,387.2,1136.7,826.5,856.3,733.9],[62,825.3,440.2,1081.4,387.7,1105.3,826.2,825.3,734.2],[65,792.0,440.4,1047.8,388.3,1071.8,825.8,792.1,734.7],[68,757.8,440.2,1014.1,388.8,1037.9,825.7,757.9,734.9],[71,724.5,439.8,981.2,389.5,1004.8,826.0,724.6,735.2],[74,688.6,439.7,946.1,389.7,969.8,826.2,688.7,736.0],[77,653.6,439.6,911.9,390.0,935.6,826.7,653.7,737.3],[80,615.9,439.3,875.9,390.2,900.0,827.8,615.8,738.6],[83,577.4,438.8,839.2,390.6,863.2,828.9,577.4,740.1],[86,539.8,438.5,803.7,390.6,827.7,829.6,539.8,741.8],[89,499.4,438.3,765.8,390.3,789.6,830.4,499.5,743.8],[92,459.9,437.7,729.4,389.6,753.2,831.5,459.8,745.6],[95,417.6,437.1,690.5,388.7,714.6,832.5,417.4,747.8],[98,374.5,436.4,650.8,387.9,675.2,833.9,374.3,750.1],[101,332.4,435.8,612.7,387.5,637.3,835.4,332.4,752.8],[104,287.1,434.5,572.2,387.5,596.8,836.8,287.0,755.7],[107,243.0,433.2,534.2,387.1,558.8,838.6,242.9,758.6],[110,196.8,431.7,493.6,385.9,518.8,840.6,196.1,761.7]],
  "board":[[943,570.0,262.0,1372.0,262.0,1372.0,707.3,570.3,707.0],[946,465.0,206.0,1469.0,204.3,1469.0,785.3,465.0,784.0],[949,322.7,129.3,1604.3,128.3,1604.7,871.7,323.0,871.0],[952,176.0,48.3,1748.3,48.7,1746.3,957.0,178.0,956.7],[955,117.0,17.3,1806.0,17.3,1802.3,988.7,118.3,991.0],[958,144.0,32.0,1779.3,32.3,1776.7,973.7,144.3,972.3],[961,223.3,75.0,1699.3,75.7,1697.7,927.7,222.7,927.7],[964,328.3,134.3,1593.7,134.3,1593.7,865.0,328.7,865.3],[967,431.7,192.3,1490.3,191.0,1491.7,805.3,430.7,804.7],[970,516.7,239.7,1407.7,238.3,1408.3,755.3,516.0,755.7],[973,579.7,276.3,1344.7,275.7,1346.0,720.7,579.0,721.3]],
  "mon":[[1010,112.0,471.0,405.0,480.0,406.0,606.0,112.0,614.0],[1013,261.7,470.3,549.0,478.0,548.7,606.0,262.3,611.7],[1016,395.3,468.0,683.3,474.3,682.3,606.0,395.7,611.0],[1019,512.0,463.7,808.3,469.3,807.7,606.3,511.7,611.0],[1022,610.0,459.0,921.7,463.3,922.0,608.7,611.7,612.0],[1025,688.7,452.3,1022.0,455.0,1021.0,612.7,689.0,614.7],[1028,740.3,444.7,1100.3,446.0,1100.0,617.3,740.0,618.7],[1031,763.3,435.3,1152.7,436.0,1153.3,622.0,762.7,623.3],[1034,755.7,425.7,1179.3,425.3,1180.3,628.0,756.0,628.3],[1037,728.0,413.3,1193.3,413.0,1193.3,635.3,727.7,635.3],[1040,699.3,398.3,1217.0,397.7,1217.0,645.3,699.7,645.3],[1043,665.7,378.7,1252.0,378.0,1252.0,659.0,665.7,659.0],[1046,622.7,354.0,1296.0,353.3,1296.3,676.3,622.0,676.3],[1049,568.3,323.7,1350.3,322.7,1350.0,698.0,568.0,698.3],[1052,504.3,288.3,1413.3,287.0,1413.0,724.3,504.7,724.0],[1055,437.3,250.0,1480.0,249.3,1480.7,753.0,437.0,751.0],[1058,371.3,212.7,1545.7,211.7,1546.0,784.3,371.3,783.3],[1061,300.7,171.0,1617.7,169.3,1617.3,841.7,300.0,840.0],[1064,219.3,122.0,1699.7,120.0,1698.3,910.7,220.0,908.3],[1067,132.7,70.7,1783.7,68.7,1784.0,981.7,133.3,979.0],[1070,55.0,25.0,1861.0,24.0,1860.7,1044.3,55.7,1043.3],[1072,6.0,0.0,1909.0,0.0,1909.0,1079.0,5.0,1079.0]],
  "tvd":[[379,672.7,167.0,1295.7,167.0,1295.7,527.1,672.7,527.1],[382,648.7,157.3,1317.7,157.3,1317.7,544.0,648.7,544.0],[385,619.7,146.0,1345.7,146.0,1345.7,565.6,619.7,565.6],[388,583.3,133.7,1380.3,133.7,1380.3,594.3,583.3,594.3],[391,540.0,120.7,1421.0,120.7,1421.0,629.9,540.0,629.9],[394,489.3,107.7,1468.3,107.7,1468.3,673.5,489.3,673.5],[397,433.7,95.3,1518.7,95.3,1518.7,722.5,433.7,722.5],[400,378.0,84.0,1568.3,84.0,1568.3,772.0,378.0,772.0],[403,326.7,77.3,1610.3,77.3,1610.3,819.3,326.7,819.3],[404,307.0,75.0,1628.0,75.0,1628.0,838.5,307.0,838.5]],
  "tvl":[[412,186.0,63.0,1740.0,63.0,1740.0,984.0,186.0,984.0],[420,150.0,59.0,1774.0,59.0,1774.0,1021.7,150.0,1021.7],[428,149.0,59.0,1774.0,59.0,1774.0,1022.0,149.0,1022.0],[436,149.0,59.0,1774.0,59.0,1774.0,1022.0,149.0,1022.0],[444,149.0,59.0,1774.0,59.0,1774.0,1022.0,149.0,1022.0],[452,149.0,58.3,1774.3,58.3,1774.3,1022.0,149.0,1022.0],[460,149.0,59.0,1774.0,59.0,1774.0,1022.0,149.0,1022.0],[468,149.7,58.0,1774.0,58.0,1774.0,1022.0,149.7,1022.0],[476,150.0,65.7,1774.0,65.7,1774.0,1022.0,150.0,1022.0],[484,149.3,68.0,1774.0,68.0,1774.0,1022.0,149.3,1022.0],[492,150.0,68.3,1774.0,68.3,1774.0,1022.0,150.0,1022.0],[500,150,66,1773,66,1773,1022,150,1022],[512,150,66,1773,66,1773,1022,150,1022],[514,154,67,1769,67,1769,1019,154,1019],[516,162,70,1761,70,1761,1013,162,1013],[518,176,75,1749,75,1749,1002,176,1002],[520,194,82,1732,82,1732,987,194,987],[522,219,90,1709,90,1709,966,219,966],[524,250,101,1680,101,1680,940,250,940]]};
const LAST = 1079, SW = 1920, SH = 1080, $ = id => document.getElementById(id);
const clamp = (v,a=0,b=1) => Math.max(a,Math.min(b,v)), ramp = (v,a,b) => clamp((v-a)/(b-a));
const film = $('film'), canvas = $('canvas'), ctx = canvas.getContext('2d',{alpha:false}), BASE = document.currentScript.src.replace(/js\/film\.js.*$/,''), track = $('track'), root = document.documentElement;
const interp = (rows,x) => {
  if (x <= rows[0][0]) return rows[0].slice(1);
  for (let i=1;i<rows.length;i++) if (x <= rows[i][0]) { const a=rows[i-1], b=rows[i], t=(x-a[0])/(b[0]-a[0]); return a.slice(1).map((v,k) => v+(b[k+1]-v)*t); }
  return rows[rows.length-1].slice(1);
};

const posOf = f => { const i=Math.max(1,MAP.findIndex(m => m[1]>=f)), a=MAP[i-1], b=MAP[i]; return a[0]+(b[0]-a[0])*(f-a[1])/(b[1]-a[1]); };

const TOTAL = posOf(1073)+100;                         // frame 1073 on is plain white: the form has gone before the office section arrives

/* --- Loading -----------------------------------------------------------------
   The film travels as 27 short video parts (img/film): d for wide windows, m for upright phones.
   Folders ending in -h264 hold the same film for devices without VP9, such as some iPhones.
   The browser's own video decoder (on the graphics chip where there is one) turns each part back into
   single pictures, so any frame can be shown in either direction. If that is not possible, for example
   when the page is opened as a file, the separate pictures in img/background are used instead. */
const CODECS = [['','vp09.00.40.08'],['-h264','avc1.640028']];
const PART = 40, PARTS = 27, GOP = 8, GROUPS = Math.ceil(LAST/GOP);
const shots = new Map();                           // frame -> {im, x, w}: ready pictures, x and w in picture coordinates
let frame = 1, dir = 1, kind = '', source = 'VideoDecoder' in window && location.protocol !== 'file:' ? video() : images();
const setKind = k => { if (k!==kind) { kind=k; source.reset(); drawn=''; } };
const prepare = () => source.prepare(), pump = () => source.pump(), grid = n => source.grid(n);
const nearest = n => {
  if (shots.has(n)) return [n,shots.get(n)];
  let best=0; for (const k of shots.keys()) if (!best || Math.abs(k-n)<Math.abs(best-n)) best=k;
  return best && Math.abs(best-n)<=source.reach ? [best,shots.get(best)] : null;
};
const ready = (n,im,x,w) => { shots.get(n)?.im.close(); shots.set(n,{im,x,w}); if (Math.abs(n-frame)<24) { dirty=true; wake(); } };
const wipe = () => { for (const g of shots.values()) g.im.close(); shots.clear(); };

function video() {
  let codec=null;
  (async () => {
    for (const c of CODECS) if ((await VideoDecoder.isConfigSupported({codec:c[1],codedWidth:1600,codedHeight:900}).catch(() => null))?.supported) { codec=c; return pump(); }
    giveUp();
  })();
  let parts=[], state=[], active=0, errs=0, resume=0, run=0, decoder=null, busy=false, groups=new Set(), jobs=[];
  const near = (c,max) => { const o=[c]; for (let i=1;i<max;i++) o.push(c+i*dir,c-i*dir); return o.filter(k => k>=0 && k<max); };
  const pump = () => {
    while (codec && active<4 && !resume) {
      const k=near(Math.floor((Math.round(frame)-1)/PART),PARTS).find(k => !state[k]); if (k===undefined) return;
      const mine=run; state[k]=1; active++;
      fetch(`${BASE}img/film/${kind}${codec[0]}/${k}.bin`).then(r => { if (r.status===404) throw 'missing'; if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => {
        if (mine!==run) return;
        const h=new DataView(b), list=[]; let at=PART*8;
        for (let i=0;i<PART;i++) { const n=h.getUint32(i*8,true); list.push({data:new Uint8Array(b,at,n),x:h.getUint32(i*8+4,true)}); at+=n; }
        parts[k]=list; state[k]=2; errs=0; feed();
      }).catch(e => {
        if (mine!==run) return;
        if (e==='missing') return giveUp();
        state[k]=0; errs++;                          // connection lost: wait, then carry on where we left off
        if (!resume) resume=setTimeout(() => { resume=0; pump(); },Math.min(6000,300*2**errs));
      }).finally(() => { if (mine===run) { active--; pump(); } });
    }
  };
  const group = n => Math.floor((n-1)/GOP);
  const next = () => { const g=group(Math.round(frame)); return [g,g+dir,g+2*dir,g-dir].find(j => j>=0 && j<GROUPS && !groups.has(j) && parts[Math.floor(j*GOP/PART)]); };
  const open = () => {
    const mine=run;
    decoder=new VideoDecoder({error:() => {}, output:f => {
      const n=f.timestamp/1000;
      jobs.push(createImageBitmap(f).then(im => { const p=parts[Math.floor((n-1)/PART)]; if (mine!==run || !groups.has(group(n))) return im.close(); const wide=im.width/im.height>1; ready(n,im,wide ? 0 : p[(n-1)%PART].x,wide ? SW : im.width/im.height*SH); }).finally(() => f.close()));
    }});
    decoder.configure({codec:codec[1],optimizeForLatency:true});
  };
  const feed = async () => {
    if (busy) return; busy=true;
    try {
      for (let j;(j=next())!==undefined;) {
        if (!decoder || decoder.state==='closed') open();
        const mine=run; groups.add(j);
        for (let n=j*GOP+1;n<=Math.min(LAST,(j+1)*GOP);n++) decoder.decode(new EncodedVideoChunk({type:n%GOP===1 ? 'key' : 'delta',timestamp:n*1000,data:parts[Math.floor((n-1)/PART)][(n-1)%PART].data}));
        try { await decoder.flush(); await Promise.all(jobs); } catch (e) { if (mine===run) throw e; }
        jobs=[];
      }
    } catch { giveUp(); }
    busy=false;
  };
  const giveUp = () => { if (source.name!=='video') return; run++; try { decoder?.close(); } catch {} wipe(); source=images(); dirty=true; wake(); source.pump(); };
  return {
    name:'video', reach:10, pump, grid:n => clamp(Math.round(n),1,LAST),
    prepare() { const g=group(Math.round(frame)); for (const j of groups) if (Math.abs(j-g)>2) { groups.delete(j); for (let n=j*GOP+1;n<=(j+1)*GOP;n++) if (shots.has(n)) { shots.get(n).im.close(); shots.delete(n); } } feed(); },
    reset() { run++; parts=[]; state=[]; active=0; groups.clear(); jobs=[]; try { decoder?.close(); } catch {} decoder=null; wipe(); pump(); }
  };
}

function images() {
  const stride = innerWidth<900 ? 2 : 1, AHEAD=14, BEHIND=7, lanes = location.protocol==='https:' ? 12 : 4;
  const imgs=[], state=new Uint8Array(LAST+1), tries=new Uint8Array(LAST+1), decoding=new Set(), coarse=[1,LAST]; let active=0, errs=0, resume=0;
  for (let s=64;s>=8;s/=2) for (let n=1;n<=LAST;n+=s) if (!coarse.includes(n)) coarse.push(n);
  const grid = n => n>LAST-.5 ? LAST : clamp(1+Math.round((n-1)/stride)*stride,1,LAST), free = n => n>=1 && n<=LAST && !state[n];
  const pick = () => {
    const c=grid(frame);
    for (let i=0;i<=AHEAD;i+=stride) if (free(c+i*dir)) return c+i*dir;
    while (coarse.length) { const n=coarse.shift(); if (!state[n]) return n; }
    for (let i=0;i<LAST;i+=stride) for (const n of [c+i*dir,c-i*dir]) if (free(n)) return n;
  };
  const pump = () => {
    while (active<lanes && !resume) {
      const n=pick(); if (!n) return;
      const im=new Image(); state[n]=1; active++; im.decoding='async';
      im.onload = () => { state[n]=2; imgs[n]=im; active--; errs=0; if (Math.abs(n-frame)<40) { dirty=true; wake(); } pump(); };
      im.onerror = () => { active--; errs++; state[n] = errs<4 && ++tries[n]>3 ? 3 : 0; if (!resume) resume=setTimeout(() => { resume=0; pump(); },Math.min(6000,300*2**errs)); };
      im.src=`${BASE}img/background/${n}.webp`;
    }
  };
  const decode = n => {
    if (state[n]!==2 || shots.has(n) || decoding.has(n) || decoding.size>5) return;
    decoding.add(n);
    imgs[n].decode().then(() => createImageBitmap(imgs[n])).then(b => ready(n,b,0,SW)).catch(() => { if (++tries[n]>3) state[n]=3; }).finally(() => decoding.delete(n));
  };
  return {
    name:'images', reach:24, pump, grid, reset() { dirty=true; pump(); },
    prepare() {
      const c=grid(frame);
      for (let i=0;i<=AHEAD;i+=stride) { decode(clamp(c+i*dir,1,LAST)); if (i<=BEHIND) decode(clamp(c-i*dir,1,LAST)); }
      if (!shots.size || !nearest(c)) for (let i=0;i<32;i++) { if (state[c+i]===2) { decode(c+i); break; } if (state[c-i]===2) { decode(c-i); break; } }
      for (const [n,g] of shots) if (Math.abs(n-c)>AHEAD+BEHIND && shots.size>1) { g.im.close(); shots.delete(n); }
    }
  };
}

/* --- Camera: how the 16:9 picture sits in this window ---------------------- */
let W=0, H=0, safeH=0, headH=0, px=1, narrow=false, V={s:1,x:0,y:0}, dirty=true;
const FOCUS = [[1,1522],[34,1310],[58,1010],[97,620],[107,1120],[115,1135],[120,1370],[126,1375],[131,690],[139,690],[153,960],[1079,960]];   // reframing for upright screens
const WIDE = [[1,1160],[106,1160],[153,960],[1079,960]];
const view = (f,g) => {                            // g: the picture on screen; an upright crop must never show its edge
  const s=Math.max(W/SW,H/SH), h=W/s/2; let x=interp(narrow ? FOCUS : WIDE,f)[0];
  if (g && g.w<SW) x=clamp(x,g.x+h,Math.max(g.x+h,g.x+g.w-h));
  return {s, x:clamp(W/2-x*s,W-SW*s,0), y:(H-SH*s)/2};
};
const quadAt = (key,f) => { const q=interp(KEYS[key],f); return [[q[0],q[1]],[q[2],q[3]],[q[4],q[5]],[q[6],q[7]]]; };
const toScreen = (p,v) => [p[0]*v.s+v.x, p[1]*v.s+v.y];
// projective transform of a w x h box onto four points, as a CSS matrix
const pin = (w,h,[a,b,c,d]) => {
  const dx1=b[0]-c[0],dx2=d[0]-c[0],sx=a[0]-b[0]+c[0]-d[0],dy1=b[1]-c[1],dy2=d[1]-c[1],sy=a[1]-b[1]+c[1]-d[1],D=dx1*dy2-dx2*dy1;
  const g=(sx*dy2-dx2*sy)/D,k=(dx1*sy-sx*dy1)/D;
  return `matrix3d(${(b[0]-a[0]+g*b[0])/w},${(b[1]-a[1]+g*b[1])/w},0,${g/w},${(d[0]-a[0]+k*d[0])/h},${(d[1]-a[1]+k*d[1])/h},0,${k/h},0,0,1,0,${a[0]},${a[1]},0,1)`;
};

/* --- Surfaces ---------------------------------------------------------------
   show: frames [fade in from, to, fade out from, to]. hold: the frame at which a
   screen's content is laid out 1:1; around it the content moves with the camera. */
const S = [
  {el:$('heroS'), key:'hero', show:[-2,-1,40,50], box:[1000,1365], size:[134,100]},
  {el:$('bimS'),  key:'bim',  show:[58,66,99,107], box:[520,900],  size:[100,100]},
  {el:$('mepS'),  key:'tvd',  show:[383,388,400,404], hold:394, part:.62},
  {el:$('tlS'),   key:'tvl',  show:[417,423,508,514], hold:460, inset:12},
  {el:$('clS'),   key:'board',show:[947,951,961,967], hold:956, inset:4},
  {el:$('coS'),   key:'mon',  show:[1049,1055,1068,1072], hold:1064, inset:6}
];
const FLAT = [
  {el:$('capHero'), show:[-2,-1,10,16]}, {el:$('exp'), show:[17,22,44,50]}, {el:$('capBim'), show:[60,68,98,106]}, {el:$('bimTags'), show:[62,70,92,99]}, {el:$('sys'), show:[103,107,142,148]},
  {el:$('sysTags'), show:[104,108,141,145]}, {el:$('teamTags'), show:[312,319,367,372]}, {el:$('capTeam'), show:[312,319,368,374]},
  {el:$('cctvTags'), show:[750,756,778,784]}, {el:$('capCctv'), show:[752,757,778,784], narrowOnly:true}
];
const vis = (f,[a,b,c,d]) => ramp(f,a,b)*(1-ramp(f,c,d));
const setVis = (o,v) => { if (v!==o.v) { o.v=v; o.el.style.opacity=v; o.el.classList.toggle('live',v>.6); } };

const layout = () => {
  for (const o of S) {
    if (o.box) { o.w=o.box[0]; o.h=o.box[1]; o.el.style.width=o.w+'px'; o.el.style.fontSize=o.size[narrow?1:0]+'px'; continue; }
    const v=view(o.hold), q=quadAt(o.key,o.hold), a=toScreen(q[0],v), c=toScreen(q[2],v), m=(o.inset||0)*v.s;
    const x0=Math.max(0,a[0]+m), x1=Math.min(W,c[0]-m), y0=Math.max(headH,a[1]+m), y1=Math.min(safeH,(o.part ? a[1]+(c[1]-a[1])*o.part : c[1])-m);
    o.w=Math.round(x1-x0); o.h=Math.round(y1-y0); o.el.style.width=o.w+'px'; o.el.style.height=o.h+'px';
    // where the box sits inside its surface, 0..1 in both directions
    o.uv=[(x0-a[0])/(c[0]-a[0]),(y0-a[1])/(c[1]-a[1]),(x1-a[0])/(c[0]-a[0]),(y1-a[1])/(c[1]-a[1])];
  }
  for (const l of Object.values(CALL)) for (const c of l) c.w=0;
  layoutCctv();
};
const wire = pts => `<path d="M${pts.map(p => p.map(Math.round).join(' ')).join('L')}"/><circle cx="${Math.round(pts[0][0])}" cy="${Math.round(pts[0][1])}" r="4"/>`;
const layoutCctv = () => {
  const v=view(765), box=$('cctvTags'), t=[...box.querySelectorAll('.tag')], pad=parseFloat(getComputedStyle($('head')).paddingLeft);
  $('blurs').innerHTML=[[-60,-60,860,370],[1280,-60,780,380],[-60,740,900,420],[1150,760,860,400]].map(([x,y,w,h]) => `<div class="blur" style="left:${x*v.s+v.x}px;top:${y*v.s+v.y}px;width:${w*v.s}px;height:${h*v.s}px"></div>`).join('');
  if (narrow) return;
  const top=headH+Math.max(4,H*.02), bot=H-Math.max(22,H*.045);
  t.forEach((e,i) => { e.style.left = i%2 ? 'auto' : pad+'px'; e.style.right = i%2 ? pad+'px' : 'auto'; e.style.top = i<2 ? top+'px' : 'auto'; e.style.bottom = i<2 ? 'auto' : H-bot+'px'; });
  const A=[[745,415],[1146,408],[720,731],[1150,720]];
  box.querySelector('svg').innerHTML = t.map((e,i) => { const r=[e.offsetLeft,e.offsetTop,e.offsetWidth,e.offsetHeight], y=i<2 ? r[1]+r[3]+8 : r[1]-8, near=i%2 ? r[0] : r[0]+r[2], far=i%2 ? r[0]+r[2] : r[0]; return wire([toScreen(A[i],v),[near,y],[far,y]]); }).join('');
};
const bimWires = (f,v) => {                         // labels follow the pipes behind the opening
  const q0=quadAt('bim',64), q=quadAt('bim',f), k=(q[1][0]-q[0][0])/(q0[1][0]-q0[0][0]);
  const at = (x,y) => toScreen([q[1][0]+(x-q0[1][0])*k,540+(y-540)*k],v);
  const t=$('bimTags').querySelectorAll('.tag'), a=at(1555,300), b=at(1440,868);
  const p=[[a,[a[0]+70*v.s,a[1]]],[b,[b[0]+44*v.s,b[1]+44*v.s]]];
  $('bimTags').querySelector('svg').innerHTML=p.map(wire).join('');
  p.forEach(([,e],i) => t[i].style.transform=`translate(${e[0]+12}px,${e[1]-16}px)`);
};

/* Callouts: [object traced as frame,x,y ...], [label offset x,y], group]. The dot stays on the object, the label sits on its line. */
const CALL = {
  sysTags:[
    {at:[[107,1115,420],[111,1120,410],[116,1168,395],[122,1188,380],[130,1130,375],[141,1060,370]], to:[330,-70], up:[40,95], group:0},
    {at:[[107,1105,270],[111,1135,245],[116,1200,205],[122,1220,180],[130,1165,175],[141,1090,175]], to:[300,-30], up:[-60,-75], group:0},
    {at:[[107,1165,560],[111,1230,560],[116,1330,560],[122,1385,555],[130,1345,555],[141,1265,555]], to:[70,105], up:[-250,-95], group:1},
    {at:[[107,1265,520],[111,1395,470],[116,1530,470],[122,1600,460],[130,1565,460],[141,1490,460]], to:[50,-150], up:[-120,-150], group:1},
    {at:[[107,700,420],[111,680,420],[116,640,420],[122,575,420],[130,510,420],[141,430,420]], to:[-50,-255], up:[0,-150], group:2},
    {at:[[107,945,500],[111,945,500],[116,960,500],[122,950,500],[130,900,490],[141,820,490]], to:[230,165], up:[-160,55], low:[75,5], group:2}],
  teamTags:[{at:[[312,575,372],[325,540,375],[365,520,372]], to:[-120,-170]}, {at:[[312,1395,325],[325,1420,392],[365,1400,385]], to:[-130,-190]}]
};
const callouts = (box,list,f,v,g) => {
  const tags=box.querySelectorAll('.tag'), head=narrow && box.id==='sysTags' && sysL[g].querySelector('h2'), floor=head ? head.getBoundingClientRect().top-6 : 0; let d='';
  list.forEach((c,i) => {
    const on = c.group===undefined || c.group===g; tags[i].classList.toggle('off',!on); if (!on) return;
    const p=interp(c.at,f), a=toScreen(p,v), to=narrow && c.up || H<520 && c.low || c.to, w=c.w||(c.w=tags[i].offsetWidth), e=[clamp(a[0]+to[0]*v.s,12,W-w-12),Math.max(headH+34,a[1]+to[1]*v.s)];
    const low=narrow && box.id==='sysTags' && a[1]>floor; tags[i].classList.toggle('off',low); if (low) return;      // its part is behind the heading on a small phone
    d+=wire([a,e,[e[0]+w,e[1]]]); tags[i].style.transform=`translate(${Math.round(e[0])}px,${Math.round(e[1])}px) translateY(-100%)`;
  });
  box.querySelector('svg').innerHTML=d;
};

/* --- Render ----------------------------------------------------------------- */
const note=$('notice');
let unit=1, target=0, pos=0, lead=0, last=0, raf=0, counter=null;
const probe = document.createElement('div'); probe.style.cssText='position:absolute;visibility:hidden;height:100vh;height:100svh;width:0'; document.body.append(probe);
const measure = () => {
  W=root.clientWidth; H=film.offsetHeight; safeH=probe.offsetHeight||H; narrow = W/H<1.35 || W<600; root.classList.toggle('narrow',narrow); root.classList.toggle('short',!narrow && H<520); headH=$('head').offsetHeight;
  px=clamp(Math.min(devicePixelRatio||1,1920/W),1,2); canvas.width=Math.round(W*px); canvas.height=Math.round(H*px); ctx.imageSmoothingQuality='medium';
  if (note && !note.hidden) root.style.setProperty('--notice',note.offsetHeight+'px');
  track.style.height=TOTAL/100*safeH+'px'; unit=safeH/100;
  for (const k in JUMP) $(k).style.top=posOf(JUMP[k])*unit+'px';
  if (narrow && !document.querySelector('.tabs [aria-pressed=true]:not([data-cat=all])')) filter('hospital'); else fitLogos();
  setKind(W/H<=.7 ? 'm' : 'd'); layout(); dirty=true; wake();
};
const draw = (g,v) => ctx.drawImage(g.im,(v.x+g.x*v.s)*px,v.y*px,g.w*v.s*px,SH*v.s*px);
let drawn='', shown=1, late=0;
const steps=[...$('steps').children], years=[...$('years').children], sysL=[...$('sysL').children], sysB=[...$('sysB').children], nav=[...document.querySelectorAll('.nav a')];
const render = () => {
  let f=interp(MAP,pos)[0];
  if (f!==frame) { dir=f>frame?1:-1; frame=f; }
  // text is placed for the frame that is really on screen, so it never slides on its surface
  prepare();
  const want=f, n=grid(f), got=nearest(n);
  if (got) { f=shown=got[0]; late=0; }
  else {                                            // nothing near yet: hold the last picture, but never hold back the words for long
    late=late||performance.now(); setTimeout(wake,300); dirty=true;
    f = performance.now()-late<2500 ? shown : n;
  }
  const v=view(Math.abs(want-f)<6 ? want : f,got && got[1]), key=[f,v.x,v.y,v.s,!!got,W,H].join();
  if (key!==drawn) { drawn=key; if (got) draw(got[1],v); else if (f!==shown) { ctx.fillStyle = f>940 ? '#dcdcda' : '#59605f'; ctx.fillRect(0,0,canvas.width,canvas.height); } }

  for (const o of S) {
    const s=vis(f,narrow && H<740 && o.key==='hero' ? [-2,-1,11,16] : o.show); setVis(o,s); if (!s) continue;
    const q=quadAt(o.key,f);
    let c=q;
    if (o.uv) { const [u0,w0,u1,w1]=o.uv, P=(u,w) => [0,1].map(i => (q[0][i]*(1-u)+q[1][i]*u)*(1-w)+(q[3][i]*(1-u)+q[2][i]*u)*w); c=[P(u0,w0),P(u1,w0),P(u1,w1),P(u0,w1)]; }
    o.el.style.transform = o.uv && Math.abs(f-o.hold)<.01 ? `translate(${toScreen(c[0],v).join('px,')}px)` : pin(o.w,o.h,c.map(p => toScreen(p,v)));
  }
  for (const o of FLAT) { const s=o.narrowOnly && !narrow ? 0 : vis(f,o.show); setVis(o,s); if (s && o.el.id==='bimTags' && !narrow) bimWires(f,v); }
  $('shade').style.opacity = Math.max(vis(f,[-2,-1,14,30]),vis(f,[56,66,98,108]),vis(f,[309,319,368,376]), narrow ? vis(f,[750,757,778,784]) : 0);

  const t=ramp(f,424,508)*4, k=Math.min(3,Math.floor(t));
  steps.forEach((e,i) => e.classList.toggle('on',i===k)); years.forEach((e,i) => { e.classList.toggle('on',i===k); e.style.setProperty('--f',clamp(t-i)); });
  const u=ramp(f,106,141)*3, j=Math.min(2,Math.floor(u));
  sysL.forEach((e,i) => e.classList.toggle('on',i===j)); sysB.forEach((e,i) => { e.classList.toggle('on',i===j); e.style.setProperty('--f',clamp(u-i)); });
  for (const [id,list] of Object.entries(CALL)) if ($(id).style.opacity>0) callouts($(id),list,f,v,j);
  const past=scrollY > $('office').offsetTop-headH;
  if (note) note.classList.toggle('away',pos>30);
  $('head').classList.toggle('ink',past || (f>949.5 && f<965) || f>1067); $('head').classList.toggle('solid',past);
  const here = f<58 ? '' : f<417 ? (f<106 ? '#bim' : '#systems') : f<530 ? '#timeline' : f<792 ? '#systems' : f<985 ? '#clients' : '#contact';
  nav.forEach(n => n.hash===here ? n.setAttribute('aria-current','true') : n.removeAttribute('aria-current'));
  $('scrub').style.transform=`scaleX(${clamp(pos/(TOTAL-100))})`; $('scrub').style.opacity=f>949&&f<965||f>1066 ? 0 : '';
  if (counter) counter.textContent=`${f} / ${LAST}`;
};
const tick = now => {
  // Two gentle stages: the film eases into motion and eases out, so a wheel click never lands as a jolt.
  // This runs whatever the Windows "Animation effects" setting is: the visitor's own scrolling drives the film.
  raf=0; const dt=Math.min(50,now-last||16); last=now; const gap=target-pos, k=1-Math.exp(-dt/85);
  lead+=(target-lead)*k; pos+=(lead-pos)*k;
  if (Math.abs(target-pos)<.03 && Math.abs(target-lead)<.03) pos=lead=target;
  if (gap || dirty) { dirty=false; render(); pump(); }
  if (pos!==target || dirty) wake();
};
const wake = () => { if (!raf) raf=requestAnimationFrame(tick); };
if (new URLSearchParams(location.search).has('frames')) { counter=document.createElement('div'); counter.className='count'; film.append(counter); }

/* --- Clients board ----------------------------------------------------------- */
const tabs=[...document.querySelectorAll('.tabs button')], logos=[...$('logos').children];
const fitLogos = () => { const n=logos.filter(l => !l.hidden).length, c=narrow ? 3 : n>30 ? 7 : n>10 ? 5 : 4; $('logos').style.setProperty('--c',c); $('logos').style.setProperty('--r',Math.max(Math.ceil(n/c),narrow?4:3)); };
const filter = cat => { tabs.forEach(b => b.setAttribute('aria-pressed',b.dataset.cat===cat)); logos.forEach(l => l.hidden = cat!=='all' && l.dataset.cat!==cat); fitLogos(); };
for (const i of document.images) { let n=0; const again = () => { if (n++<20) setTimeout(() => { i.src=i.getAttribute('src'); },3000); }; i.addEventListener('error',again); if (i.complete && !i.naturalWidth) again(); }   // logos lost to a dropped connection come back
tabs.forEach(b => b.onclick = () => filter(b.dataset.cat));

/* --- Language and privacy ------------------------------------------------------ */
const keep = (store,k,v) => { try { if (v===undefined) return window[store].getItem(k); v===null ? window[store].removeItem(k) : window[store].setItem(k,v); } catch { return null; } };
document.querySelector('.lang').addEventListener('click',() => keep('sessionStorage','place',String(scrollY/unit)));      // the other language opens at the same scene
$('showMap').onclick = () => { const f=document.createElement('iframe'), b=$('showMap'); f.src=b.dataset.src; f.title=b.dataset.title; f.loading='lazy'; f.referrerPolicy='no-referrer-when-downgrade'; f.allowFullscreen=true; b.closest('.ask').replaceWith(f); };
if (note) {
  if (keep('localStorage','notice-read')) note.remove();
  else { note.hidden=false; root.classList.add('has-notice'); $('noticeOk').onclick = () => { keep('localStorage','notice-read','1'); root.classList.remove('has-notice'); note.hidden=true; }; }
}

/* --- Moving around ------------------------------------------------------------ */
const go = y => scrollTo({top:y,behavior:'smooth'});
const yOf = id => id in JUMP ? posOf(JUMP[id])*unit : id==='top' ? 0 : $(id).offsetTop;
const menu=document.querySelector('.menu'), setMenu = o => { $('nav').classList.toggle('open',o); menu.setAttribute('aria-expanded',o); menu.setAttribute('aria-label',menu.dataset[o?'close':'open']); };
menu.onclick = () => setMenu(!$('nav').classList.contains('open'));
addEventListener('keydown',e => { if (e.key==='Escape') setMenu(false); });
document.addEventListener('click',e => { const a=e.target.closest('a[href^="#"]'); if (!a || !$(a.hash.slice(1))) return; e.preventDefault(); setMenu(false); history.pushState(null,'',a.hash); go(yOf(a.hash.slice(1))); });
addEventListener('popstate',() => { const id=location.hash.slice(1)||'top'; if ($(id)) go(yOf(id)); });
sysB.forEach((b,i) => b.onclick = () => go(posOf(106+(i+.45)*35/3)*unit));
years.forEach((b,i) => b.onclick = () => go(posOf(424+(i+.4)*21)*unit));
const OWN={mepS:'mep',tlS:'timeline',clS:'clients',coS:'contact'};
film.addEventListener('focusin',e => { film.scrollTop=0; const s=e.target.closest('.on-set'); if (s && !s.classList.contains('live')) scrollTo(0,yOf(OWN[s.id])); });

addEventListener('scroll',() => { target=Math.min(scrollY/unit,TOTAL); wake(); },{passive:true});
let w0=innerWidth,h0=innerHeight;
addEventListener('resize',() => { if (matchMedia('(pointer:coarse)').matches && innerWidth===w0 && Math.abs(innerHeight-h0)<140) return; w0=innerWidth; h0=innerHeight; const p=scrollY/unit; measure(); if (p<TOTAL) scrollTo(0,p*unit); target=Math.min(scrollY/unit,TOTAL); dirty=true; wake(); });
measure(); target=pos=lead=Math.min(scrollY/unit,TOTAL); pump(); wake();
const place=keep('sessionStorage','place'), h=location.hash.slice(1); keep('sessionStorage','place',null);
if (place) requestAnimationFrame(() => scrollTo(0,place*unit)); else if (h && $(h)) requestAnimationFrame(() => scrollTo(0,yOf(h)));
if (document.fonts) document.fonts.ready.then(() => { layout(); dirty=true; wake(); });
}
