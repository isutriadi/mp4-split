const ASSET_VERSION = new URL(import.meta.url).searchParams.get("v") || "dev";
const buildVersionElement = document.getElementById("build-version");
if (buildVersionElement) buildVersionElement.textContent = `Build ${ASSET_VERSION}`;
const ffmpegModuleURL = new URL("../vendor/ffmpeg/esm/index.js?v="+ASSET_VERSION, import.meta.url).href;
const { FFmpeg } = await import(ffmpegModuleURL);
const $ = (id) => document.getElementById(id);

const LANGUAGE_KEY = "mp4cutter.language.v1";
const translations = {"Your files stay on your device":"File Anda tetap di perangkat","SIMPLE VIDEO EDITING":"EDIT VIDEO SEDERHANA","Cut the moments":"Potong momen","that matter.":"yang berarti.","Trim MP4 videos with precision. Choose your start and end points, then export your clips — right in your browser.":"Potong video MP4 dengan presisi. Pilih titik awal dan akhir, lalu ekspor klip langsung di browser.","Drop your MP4 here":"Letakkan file MP4 di sini","or ":"atau ","browse files":"pilih file"," from your device":" dari perangkat Anda","MP4 video · Processed locally · No upload":"Video MP4 · Diproses lokal · Tanpa unggah","Change video":"Ganti video","Loading video details…":"Memuat detail video…","Video preview":"Pratinjau video","Crop video":"Potong area video","Drag on the video to select an area":"Seret pada video untuk memilih area","Enable crop":"Aktifkan crop","Reset area":"Atur ulang area","Template name (e.g. Shorts)":"Nama template (mis. Shorts)","Save template":"Simpan template","Choose a saved template…":"Pilih template tersimpan…","Delete":"Hapus","Templates are stored in this browser. Crop requires Precise cut (video re-encoding).":"Template disimpan di browser ini. Crop memerlukan Potong presisi (encode ulang video).","Play video":"Putar video","Stop and reset playhead":"Hentikan dan reset posisi","Capture current frame":"Ambil frame saat ini","Capture current frame as PNG":"Simpan frame saat ini sebagai PNG","Back one frame":"Mundur satu frame","Forward one frame":"Maju satu frame","Full video":"Video penuh","Selected range":"Rentang terpilih","Space to play / pause":"Spasi untuk putar / jeda","Choose your clip":"Pilih klip","Drag the handles or enter a time":"Geser penanda atau masukkan waktu","START TIME":"WAKTU MULAI","END TIME":"WAKTU AKHIR","Set":"Atur","CLIP LENGTH":"DURASI KLIP","Export settings":"Pengaturan ekspor","Precise cut":"Potong presisi","Re-encode for frame-accurate trimming. Slower, consistent results.":"Encode ulang agar pemotongan akurat per frame. Lebih lambat, hasil konsisten.","Recommended":"Disarankan","Fast cut":"Potong cepat","Copy existing streams without re-encoding. Very fast; may snap to a nearby keyframe.":"Salin stream tanpa encode ulang. Sangat cepat, tetapi dapat bergeser ke keyframe terdekat.","＋ Add to clip list":"＋ Tambahkan ke daftar klip","Split video":"Potong video","Preparing FFmpeg…":"Menyiapkan FFmpeg…","The first run may take a moment to load the video engine.":"Pemakaian pertama mungkin memerlukan waktu untuk memuat mesin video.","Clip list":"Daftar klip","Clear list":"Hapus daftar","Your clips are ready":"Klip Anda siap","PRIVATE BY DESIGN":"PRIVASI SEBAGAI PRIORITAS","Your video never":"Video Anda tidak pernah","leaves your device.":"meninggalkan perangkat.","MP4 Cutter uses FFmpeg WebAssembly to process video locally in your browser. Your files are never uploaded to a server. For large videos, make sure your browser has enough available memory.":"MP4 Cutter menggunakan FFmpeg WebAssembly untuk memproses video secara lokal di browser. File Anda tidak pernah diunggah ke server. Untuk video berukuran besar, pastikan browser memiliki memori yang cukup.","Made for quick, private video cuts · ":"Dibuat untuk memotong video dengan cepat dan privat · ","Build ":"Build "};
Object.assign(translations, {"Load a video before capturing a frame.":"Muat video terlebih dahulu untuk mengambil frame.","The video frame is not ready yet. Try again in a moment.":"Frame video belum siap. Coba lagi sebentar.","Could not create an image canvas.":"Tidak dapat membuat kanvas gambar.","Could not encode this frame as PNG.":"Tidak dapat mengodekan frame ini sebagai PNG.","Could not save templates in this browser.":"Tidak dapat menyimpan template di browser ini.","Crop area reset.":"Area crop diatur ulang.","Draw a crop area first.":"Buat area crop terlebih dahulu.","Enter a template name.":"Masukkan nama template.","Crop template saved.":"Template crop disimpan.","Template deleted.":"Template dihapus.","Please choose an MP4 video.":"Pilih video MP4.","Could not read this video's duration.":"Tidak dapat membaca durasi video ini.","Crop requires Precise cut.":"Crop memerlukan Potong presisi.","Clip added to the list.":"Klip ditambahkan ke daftar.","Video processing failed. See the message below.":"Pemrosesan video gagal. Lihat pesan di bawah.","Pause video":"Jeda video","Play video":"Putar video","No crop area. Enable crop, then drag over the video.":"Belum ada area crop. Aktifkan crop, lalu seret pada video.","Crop is disabled. Enable crop to apply the saved area.":"Crop tidak aktif. Aktifkan crop untuk menerapkan area tersimpan.","Disable crop":"Nonaktifkan crop","Area: ":"Area: "," · drag to move, corner to resize.":" · seret untuk memindahkan, sudut untuk mengubah ukuran.","Preparing FFmpeg engine…":"Menyiapkan mesin FFmpeg…","Initializing FFmpeg WebAssembly…":"Menginisialisasi FFmpeg WebAssembly…","Could not finish":"Tidak dapat menyelesaikan","Creating clip ":"Membuat klip ","Download ↓":"Unduh ↓"});
const reverseTranslations = Object.fromEntries(Object.entries(translations).map(([en,id]) => [id,en]));
let currentLanguage = localStorage.getItem(LANGUAGE_KEY) === "id" ? "id" : "en";
const translatedNodes = new WeakSet();
function setTranslated(node, value) { translatedNodes.add(node); node.nodeValue = value; }
function translateValue(value, language=currentLanguage) {
  const dictionary = language === "id" ? translations : reverseTranslations;
  const trimmed = value.trim();
  if (dictionary[trimmed]) return value.replace(trimmed,dictionary[trimmed]);
  if (language === "id") {
    if (trimmed.startsWith("Template applied: ")) return value.replace(trimmed, "Template diterapkan: " + trimmed.slice(18));
    if (trimmed.startsWith("Area: ")) return value.replace(trimmed, "Area: " + trimmed.slice(6).replace(" · drag to move, corner to resize.", " · seret untuk memindahkan, sudut untuk mengubah ukuran."));
    if (trimmed.startsWith("Cropped frame captured as PNG")) return value.replace("Cropped frame captured as PNG", "Frame hasil crop disimpan sebagai PNG");
    if (trimmed.startsWith("Full frame captured as PNG")) return value.replace("Full frame captured as PNG", "Frame penuh disimpan sebagai PNG");
    if (trimmed.startsWith("Created clip ")) return value.replace("Created clip ", "Membuat klip ");
    if (trimmed.startsWith("Creating clip ")) return value.replace("Creating clip ", "Membuat klip ");
    if (trimmed.startsWith("Clip ")) return value.replace(/^Clip /, "Klip ");
  }
  return value;
}
function translatePage(language=currentLanguage) {
  currentLanguage = language;
  document.documentElement.lang = language;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) { const translated = translateValue(node.nodeValue, language); if (translated !== node.nodeValue) setTranslated(node, translated); }
  document.querySelectorAll("[placeholder],[title],[aria-label]").forEach(el => {
    ["placeholder","title","aria-label"].forEach(attr => {
      if (el.hasAttribute(attr)) el.setAttribute(attr, translateValue(el.getAttribute(attr), language));
    });
  });
  const selector = document.getElementById("language-select");
  if (selector) selector.value = language;
}
const languageSelector = document.getElementById("language-select");
if (languageSelector) {
  languageSelector.value = currentLanguage;
  languageSelector.addEventListener("change", () => {
    currentLanguage = languageSelector.value;
    localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    translatePage(currentLanguage);
  });
}
const languageObserver = new MutationObserver(records => {
  for (const record of records) {
    if (record.type === "characterData") {
      const translated = translateValue(record.target.nodeValue);
      if (translated !== record.target.nodeValue) record.target.nodeValue = translated;
    } else {
      record.addedNodes.forEach(added => {
        if (added.nodeType === Node.TEXT_NODE) {
          const translated = translateValue(added.nodeValue);
          if (translated !== added.nodeValue) setTranslated(added, translated);
        } else if (added.nodeType === Node.ELEMENT_NODE) {
          const walker = document.createTreeWalker(added, NodeFilter.SHOW_TEXT);
          let textNode;
          while ((textNode = walker.nextNode())) {
            const translated = translateValue(textNode.nodeValue);
            if (translated !== textNode.nodeValue) setTranslated(textNode, translated);
          }
        }
      });
    }
  }
});
languageObserver.observe(document.body, {subtree:true, childList:true, characterData:true});
if (currentLanguage === "id") translatePage("id");

const els = {
  fileInput:$("file-input"), dropzone:$("dropzone"), editor:$("editor"), video:$("video"),
  fileName:$("file-name"), fileMeta:$("file-meta"), placeholder:$("video-placeholder"),
  play:$("play-btn"), stop:$("stop-btn"), capture:$("capture-frame-btn"), current:$("current-time"), duration:$("duration-time"), cropLayer:$("crop-layer"), cropBox:$("crop-box"), cropToggle:$("crop-toggle"), cropReset:$("crop-reset"), cropInfo:$("crop-info"), cropTemplateName:$("crop-template-name"), cropSave:$("crop-save"), cropTemplateSelect:$("crop-template-select"), cropDelete:$("crop-delete"),
  startRange:$("start-range"), endRange:$("end-range"), selection:$("selection-band"),
  playhead:$("playhead"), startTime:$("start-time"), endTime:$("end-time"),
  clipLength:$("clip-length"), error:$("time-error"), split:$("split-btn"),
  add:$("add-clip-btn"), queue:$("clip-queue"), queueItems:$("queue-items"),
  results:$("results"), resultItems:$("result-items"), progress:$("progress-wrap"),
  progressLabel:$("progress-label"), progressPercent:$("progress-percent"),
  progressBar:$("progress-bar"), progressDetail:$("progress-detail"), toast:$("toast")
};

let sourceFile = null;
let duration = 0;
let ffmpeg = null;
let ffmpegReady = false;
let busy = false;
let queuedClips = [];
let playbackScope = "full";
let cropEnabled=false,cropRect=null,cropTemplates=[],cropPointer=null;
const CROP_STORAGE_KEY="mp4cutter.cropTemplates.v1";
const CROP_ACTIVE_KEY=CROP_STORAGE_KEY+".active";
let toastTimer;

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2600);
}
function timeText(seconds) {
  if (!Number.isFinite(seconds)) return "00:00.000";
  const ms = Math.round(Math.max(0,seconds)*1000);
  const h = Math.floor(ms/3600000), m = Math.floor(ms%3600000/60000), s = Math.floor(ms%60000/1000), milli = ms%1000;
  return (h ? String(h).padStart(2,"0")+":" : "") + String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")+"."+String(milli).padStart(3,"0");
}
function parseTime(value) {
  const parts = value.trim().split(":");
  if (parts.length < 2 || parts.length > 3) return NaN;
  const sec = Number(parts.pop()), min = Number(parts.pop()), hour = parts.length ? Number(parts.pop()) : 0;
  if (![sec,min,hour].every(Number.isFinite) || sec < 0 || sec >= 60 || min < 0 || min >= 60 || hour < 0) return NaN;
  return hour*3600+min*60+sec;
}
function getSelection() { return {start:parseTime(els.startTime.value),end:parseTime(els.endTime.value)}; }
function updateSelection(source="fields") {
  if (!duration) return;
  let start, end;
  if (source === "ranges") {
    start = Number(els.startRange.value)/1000*duration;
    end = Number(els.endRange.value)/1000*duration;
    if (end <= start) end = Math.min(duration,start+0.04);
    els.startTime.value=timeText(start); els.endTime.value=timeText(end);
  } else {
    ({start,end}=getSelection());
    if (!Number.isFinite(start)||!Number.isFinite(end)) { els.error.textContent="Use HH:MM:SS.mmm or MM:SS.mmm."; return; }
    start=Math.max(0,Math.min(duration,start)); end=Math.max(0,Math.min(duration,end));
    if (end<=start) { els.error.textContent="End time must be later than start time."; return; }
    els.startTime.value=timeText(start); els.endTime.value=timeText(end);
    els.startRange.value=Math.round(start/duration*1000); els.endRange.value=Math.round(end/duration*1000);
  }
  els.error.textContent="";
  const left=start/duration*100, right=end/duration*100;
  els.selection.style.left=left+"%"; els.selection.style.width=(right-left)+"%";
  els.clipLength.textContent=timeText(end-start);
}

async function captureCurrentFrame(){
  if(!sourceFile||!duration||!els.video.videoWidth||!els.video.videoHeight){showToast("Load a video before capturing a frame.");return;}
  if(els.video.readyState<2){showToast("The video frame is not ready yet. Try again in a moment.");return;}
  const video=els.video,fullWidth=video.videoWidth,fullHeight=video.videoHeight;
  let sx=0,sy=0,sw=fullWidth,sh=fullHeight;
  if(cropEnabled&&cropRect){
    sx=Math.max(0,Math.min(fullWidth-1,Math.round(cropRect.x*fullWidth)));
    sy=Math.max(0,Math.min(fullHeight-1,Math.round(cropRect.y*fullHeight)));
    sw=Math.max(1,Math.min(fullWidth-sx,Math.round(cropRect.w*fullWidth)));
    sh=Math.max(1,Math.min(fullHeight-sy,Math.round(cropRect.h*fullHeight)));
  }
  const canvas=document.createElement("canvas");
  canvas.width=sw;canvas.height=sh;
  const context=canvas.getContext("2d");
  if(!context){showToast("Could not create an image canvas.");return;}
  context.drawImage(video,sx,sy,sw,sh,0,0,sw,sh);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
  if(!blob){showToast("Could not encode this frame as PNG.");return;}
  const url=URL.createObjectURL(blob),anchor=document.createElement("a");
  const base=(sourceFile.name.replace(/\.[^.]+$/,"")||"video").replace(/[^a-z0-9_-]+/gi,"-");
  const timestamp=timeText(video.currentTime).replace(/[:.]/g,"-");
  anchor.href=url;anchor.download=base+"-frame-"+timestamp+(cropEnabled&&cropRect?"-cropped":"")+".png";
  document.body.append(anchor);anchor.click();anchor.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  showToast((cropEnabled&&cropRect?"Cropped":"Full")+" frame captured as PNG ("+sw+"×"+sh+").");
}
els.capture.addEventListener("click",captureCurrentFrame);

function setPlayhead(time) {
  if (!duration) return;
  els.current.textContent=timeText(time);
  els.playhead.style.left=Math.min(100,Math.max(0,time/duration*100))+"%";
}
function renderCropTemplates(){const selected=els.cropTemplateSelect.value||localStorage.getItem(CROP_ACTIVE_KEY)||"";els.cropTemplateSelect.innerHTML="<option value=''>Choose a saved template…</option>";cropTemplates.forEach((t,i)=>{const o=document.createElement("option");o.value=t.id;o.textContent=t.name||("Template "+(i+1));els.cropTemplateSelect.append(o);});if(cropTemplates.some(t=>t.id===selected))els.cropTemplateSelect.value=selected;els.cropDelete.disabled=!els.cropTemplateSelect.value;}
function persistCropTemplates(){try{localStorage.setItem(CROP_STORAGE_KEY,JSON.stringify(cropTemplates));}catch{showToast("Could not save templates in this browser.");}}
function loadCropTemplates(){try{const d=JSON.parse(localStorage.getItem(CROP_STORAGE_KEY)||"[]");cropTemplates=Array.isArray(d)?d:[];}catch{cropTemplates=[];}renderCropTemplates();}
function cropBounds(){const v=els.video.getBoundingClientRect(),f=els.video.parentElement.getBoundingClientRect();return{left:v.left-f.left,top:v.top-f.top,width:v.width,height:v.height};}
function clampCrop(r){const min=.02,w=Math.max(min,Math.min(1,r.w)),h=Math.max(min,Math.min(1,r.h));return{x:Math.max(0,Math.min(1-w,r.x)),y:Math.max(0,Math.min(1-h,r.y)),w,h};}
function renderCropBox(){const b=cropBounds();els.cropLayer.classList.toggle("active",cropEnabled);if(!cropRect||!b.width||!b.height){els.cropBox.classList.add("hidden");els.cropSave.disabled=true;els.cropInfo.textContent="No crop area. Enable crop, then drag over the video.";return;}if(!cropEnabled){els.cropBox.classList.add("hidden");els.cropSave.disabled=false;els.cropInfo.textContent="Crop is disabled. Enable crop to apply the saved area.";return;}els.cropBox.classList.remove("hidden");Object.assign(els.cropBox.style,{left:(b.left+cropRect.x*b.width)+"px",top:(b.top+cropRect.y*b.height)+"px",width:(cropRect.w*b.width)+"px",height:(cropRect.h*b.height)+"px"});els.cropInfo.textContent="Area: "+Math.round(cropRect.w*100)+"% × "+Math.round(cropRect.h*100)+"% · drag to move, corner to resize.";els.cropSave.disabled=false;}
function setCropEnabled(v){cropEnabled=v;els.cropToggle.classList.toggle("active",v);els.cropToggle.textContent=v?"Disable crop":"Enable crop";els.cropToggle.setAttribute("aria-pressed",String(v));if(v&&document.querySelector('input[name="cut-mode"]:checked')?.value==="fast"){document.querySelector('input[name="cut-mode"][value="accurate"]').checked=true;showToast("Crop requires Precise cut; mode changed.");}renderCropBox();}
function cropPosition(e){const r=els.video.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,inside:e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};}
function applyCropTemplate(id){const t=cropTemplates.find(x=>x.id===id);if(!t)return;cropRect=clampCrop(t.rect);setCropEnabled(true);showToast("Template applied: "+t.name);}
function cropFilter(){if(!cropEnabled||!cropRect)return null;const vw=els.video.videoWidth,vh=els.video.videoHeight,even=n=>Math.max(2,Math.floor(n/2)*2);let x=even(cropRect.x*vw),y=even(cropRect.y*vh),w=even(cropRect.w*vw),h=even(cropRect.h*vh);w=Math.min(w,even(vw-x));h=Math.min(h,even(vh-y));x=Math.max(0,Math.min(x,even(vw)-w));y=Math.max(0,Math.min(y,even(vh)-h));if(w<2||h<2)throw new Error("Crop area is too small for this video.");return "crop="+w+":"+h+":"+x+":"+y;}
els.cropToggle.addEventListener("click",()=>setCropEnabled(!cropEnabled));
els.cropReset.addEventListener("click",()=>{cropRect=null;renderCropBox();showToast("Crop area reset.");});
els.cropSave.addEventListener("click",()=>{const name=els.cropTemplateName.value.trim();if(!cropRect){showToast("Draw a crop area first.");return;}if(!name){els.cropTemplateName.focus();showToast("Enter a template name.");return;}const id="crop-"+Date.now().toString(36);cropTemplates.push({id,name,rect:{...cropRect}});persistCropTemplates();renderCropTemplates();els.cropTemplateSelect.value=id;localStorage.setItem(CROP_ACTIVE_KEY,id);showToast("Crop template saved.");});
els.cropTemplateSelect.addEventListener("change",()=>{if(els.cropTemplateSelect.value){localStorage.setItem(CROP_ACTIVE_KEY,els.cropTemplateSelect.value);applyCropTemplate(els.cropTemplateSelect.value);}else{localStorage.removeItem(CROP_ACTIVE_KEY);els.cropDelete.disabled=true;}});
els.cropDelete.addEventListener("click",()=>{const id=els.cropTemplateSelect.value;if(!id)return;cropTemplates=cropTemplates.filter(t=>t.id!==id);persistCropTemplates();localStorage.removeItem(CROP_ACTIVE_KEY);renderCropTemplates();cropRect=null;setCropEnabled(false);renderCropBox();showToast("Template deleted.");});
els.cropLayer.addEventListener("pointerdown",e=>{if(!cropEnabled||!duration)return;const p=cropPosition(e);if(!p.inside)return;const handle=e.target.closest(".crop-handle");if(e.target.closest(".crop-box")&&cropRect)cropPointer={mode:handle?"resize":"move",x:p.x,y:p.y,rect:{...cropRect}};else{cropPointer={mode:"draw",x:p.x,y:p.y,rect:null};cropRect={x:p.x,y:p.y,w:.02,h:.02};}els.cropLayer.setPointerCapture(e.pointerId);renderCropBox();e.preventDefault();});
els.cropLayer.addEventListener("pointermove",e=>{if(!cropPointer)return;const p=cropPosition(e),dx=p.x-cropPointer.x,dy=p.y-cropPointer.y,s=cropPointer.rect;if(cropPointer.mode==="draw")cropRect=clampCrop({x:Math.min(cropPointer.x,p.x),y:Math.min(cropPointer.y,p.y),w:Math.abs(dx),h:Math.abs(dy)});else if(cropPointer.mode==="move")cropRect=clampCrop({...s,x:s.x+dx,y:s.y+dy});else cropRect=clampCrop({...s,w:s.w+dx,h:s.h+dy});renderCropBox();});
["pointerup","pointercancel","lostpointercapture"].forEach(t=>els.cropLayer.addEventListener(t,()=>cropPointer=null));
loadCropTemplates();
function fitVideoPreview() {
  const video=els.video, frame=video.parentElement;
  const sourceWidth=video.videoWidth, sourceHeight=video.videoHeight;
  if (!sourceWidth || !sourceHeight || !frame) return;
  const availableWidth=frame.clientWidth, availableHeight=frame.clientHeight;
  if (!availableWidth || !availableHeight) return;
  const scale=Math.min(availableWidth/sourceWidth,availableHeight/sourceHeight);
  video.style.width=Math.floor(sourceWidth*scale)+"px";
  video.style.height=Math.floor(sourceHeight*scale)+"px";
  video.style.maxWidth="100%";
  video.style.maxHeight="100%";
  video.style.objectFit="fill";
  renderCropBox();
}
const previewResizeObserver=new ResizeObserver(fitVideoPreview);
previewResizeObserver.observe(els.video.parentElement);
function loadVideo(file) {
  if (!file) return;
  if (!file.type.startsWith("video/") && !file.name.toLowerCase().endsWith(".mp4")) { showToast("Please choose an MP4 video."); return; }
  if (sourceFile) URL.revokeObjectURL(els.video.src);
  sourceFile=file; duration=0; queuedClips=[]; cropRect=null; setCropEnabled(false);
  els.queue.classList.add("hidden"); els.results.classList.add("hidden"); els.resultItems.innerHTML="";
  els.dropzone.classList.add("hidden"); els.editor.classList.remove("hidden");
  els.fileName.textContent=file.name;
  els.fileMeta.textContent=(file.size/1024/1024).toFixed(1)+" MB · Reading video…";
  els.video.src=URL.createObjectURL(file); els.video.load();
  els.placeholder.classList.remove("hidden");
  els.startTime.value="00:00.000"; els.endTime.value="00:00.000";
  els.startRange.value=0; els.endRange.value=1000;
}
els.video.addEventListener("loadedmetadata",()=>{
  duration=els.video.duration;
  if (!Number.isFinite(duration)) { showToast("Could not read this video's duration."); return; }
  const orientation=els.video.videoHeight>els.video.videoWidth?"Portrait":els.video.videoWidth>els.video.videoHeight?"Landscape":"Square";
  fitVideoPreview();
  const saved=cropTemplates.find(t=>t.id===els.cropTemplateSelect.value);if(saved){cropRect=clampCrop(saved.rect);setCropEnabled(true);}
  renderCropBox();
  els.fileMeta.textContent=(sourceFile.size/1024/1024).toFixed(1)+" MB · "+orientation+" · "+els.video.videoWidth+"×"+els.video.videoHeight+" · "+timeText(duration);
  els.duration.textContent=timeText(duration);
  els.endTime.value=timeText(duration);
  updateSelection();
  els.placeholder.classList.add("hidden");
});
els.video.addEventListener("timeupdate",()=>{
  setPlayhead(els.video.currentTime);
  if (playbackScope==="selection" && !els.video.paused) {
    const range=getSelection();
    if (Number.isFinite(range.end) && els.video.currentTime>=range.end) {
      els.video.pause(); els.video.currentTime=range.end;
    }
  }
});
els.video.addEventListener("play",()=>{els.play.textContent="Ⅱ";els.play.setAttribute("aria-label","Pause video");});
els.video.addEventListener("pause",()=>{els.play.textContent="▶";els.play.setAttribute("aria-label","Play video");});
$("browse-btn").addEventListener("click",()=>els.fileInput.click());
$("change-file-btn").addEventListener("click",()=>els.fileInput.click());
els.fileInput.addEventListener("change",e=>{loadVideo(e.target.files[0]);e.target.value="";});
["dragenter","dragover"].forEach(type=>els.dropzone.addEventListener(type,e=>{e.preventDefault();els.dropzone.classList.add("dragover");}));
["dragleave","drop"].forEach(type=>els.dropzone.addEventListener(type,e=>{e.preventDefault();els.dropzone.classList.remove("dragover");}));
els.dropzone.addEventListener("drop",e=>loadVideo(e.dataTransfer.files[0]));
function setPlaybackScope(scope) {
  playbackScope=scope;
  const full=$("play-full-btn"), selected=$("play-selection-btn");
  full.classList.toggle("active",scope==="full");
  selected.classList.toggle("active",scope==="selection");
  full.setAttribute("aria-pressed",String(scope==="full"));
  selected.setAttribute("aria-pressed",String(scope==="selection"));
}
$("play-full-btn").addEventListener("click",()=>setPlaybackScope("full"));
$("play-selection-btn").addEventListener("click",()=>setPlaybackScope("selection"));
document.querySelectorAll('input[name="cut-mode"]').forEach(input=>input.addEventListener("change",()=>{if(cropEnabled&&input.checked&&input.value==="fast"){document.querySelector('input[name="cut-mode"][value="accurate"]').checked=true;showToast("Crop requires Precise cut.");}}));
 els.stop.addEventListener("click",()=>{
  els.video.pause();
  const target=playbackScope==="selection"?getSelection().start:0;
  if (!Number.isFinite(target)) {els.error.textContent="Set a valid start time before stopping in the selected range.";return;}
  els.video.currentTime=Math.max(0,Math.min(duration,target));
  setPlayhead(els.video.currentTime);
 });
els.play.addEventListener("click",()=>{
  if (!els.video.paused) {els.video.pause();return;}
  if (playbackScope==="selection") {
    try {
      const range=currentClip();
      if (els.video.currentTime<range.start || els.video.currentTime>=range.end) els.video.currentTime=range.start;
    } catch(error) {els.error.textContent=error.message;return;}
  }
  els.video.play();
});
$("back-frame-btn").addEventListener("click",()=>{els.video.pause();els.video.currentTime=Math.max(0,els.video.currentTime-1/30);});
$("forward-frame-btn").addEventListener("click",()=>{els.video.pause();els.video.currentTime=Math.min(duration,els.video.currentTime+1/30);});
document.addEventListener("keydown",e=>{
  if (e.code==="Space" && !["INPUT","TEXTAREA","BUTTON"].includes(document.activeElement.tagName) && !els.editor.classList.contains("hidden")) {e.preventDefault();els.play.click();}
});
// Click or drag anywhere on the timeline to seek the preview playhead.
let timelineSeeking=false;
function seekFromTimeline(event) {
  if (!duration) return;
  const rect=$("timeline").getBoundingClientRect();
  if (!rect.width) return;
  const ratio=Math.max(0,Math.min(1,(event.clientX-rect.left)/rect.width));
  const time=ratio*duration;
  els.video.currentTime=time;
  setPlayhead(time);
}
$("timeline").addEventListener("pointerdown",event=>{
  if (event.target.closest(".range-handle")) return;
  timelineSeeking=true;
  $("timeline").setPointerCapture?.(event.pointerId);
  seekFromTimeline(event);
});
$("timeline").addEventListener("pointermove",event=>{
  if (timelineSeeking) seekFromTimeline(event);
});
["pointerup","pointercancel","lostpointercapture"].forEach(type=>$("timeline").addEventListener(type,()=>{timelineSeeking=false;}));

els.startRange.addEventListener("input",()=>updateSelection("ranges"));
els.endRange.addEventListener("input",()=>updateSelection("ranges"));
[els.startTime,els.endTime].forEach(input=>input.addEventListener("change",()=>updateSelection()));
$("mark-start").addEventListener("click",()=>{els.startTime.value=timeText(els.video.currentTime);updateSelection();});
$("mark-end").addEventListener("click",()=>{els.endTime.value=timeText(els.video.currentTime);updateSelection();});

function currentClip() {
  const {start,end}=getSelection();
  if (!Number.isFinite(start)||!Number.isFinite(end)||start<0||end>duration||end<=start) throw new Error("Choose a valid start and end time first.");
  return {start,end};
}
function renderQueue() {
  els.queue.classList.toggle("hidden",queuedClips.length===0);
  els.queueItems.innerHTML="";
  queuedClips.forEach((clip,index)=>{
    const row=document.createElement("div"); row.className="queue-item";
    const info=document.createElement("div");
    const title=document.createElement("strong"); title.textContent="Clip "+(index+1);
    const sub=document.createElement("small"); sub.textContent=timeText(clip.start)+" → "+timeText(clip.end)+" · "+timeText(clip.end-clip.start);
    info.append(title,sub);
    const remove=document.createElement("button"); remove.className="remove-clip"; remove.type="button"; remove.textContent="×"; remove.setAttribute("aria-label","Remove clip "+(index+1));
    remove.addEventListener("click",()=>{queuedClips.splice(index,1);renderQueue();});
    row.append(info,remove); els.queueItems.append(row);
  });
}
els.add.addEventListener("click",()=>{
  try {const clip=currentClip();queuedClips.push(clip);renderQueue();showToast("Clip added to the list.");}
  catch(error){els.error.textContent=error.message;}
});
$("clear-queue-btn").addEventListener("click",()=>{queuedClips=[];renderQueue();});
function setProgress(label,percent,detail="") {
  els.progress.classList.remove("hidden");
  els.progressLabel.textContent=label;
  els.progressPercent.textContent=Math.round(percent)+"%";
  els.progressBar.style.width=Math.max(0,Math.min(100,percent))+"%";
  els.progressDetail.textContent=detail;
}
async function checkFFmpegAsset(url,label) {
  setProgress("Checking "+label+"…",5,"Build "+ASSET_VERSION+" · Checking the versioned file hosted on this site.");
  let response;
  try {
    response=await fetch(url,{method:"HEAD",cache:"no-store"});
  } catch(error) {
    throw new Error("Cannot reach "+label+". Check your internet connection or whether GitHub Pages has finished deploying build "+ASSET_VERSION+".");
  }
  if (!response.ok) throw new Error(label+" returned HTTP "+response.status+". Check the deployed file path and GitHub Pages deployment.");
  const size=Number(response.headers.get("content-length")||0);
  return size;
}
async function initFFmpeg() {
  if (ffmpegReady) return;
  if (!ffmpeg) {
    ffmpeg=new FFmpeg();
    ffmpeg.on("progress",({progress})=>{
      if (busy && ffmpegReady) setProgress("Processing video…",Math.max(2,progress*100),"Encoding the selected section in your browser.");
    });
    ffmpeg.on("log",({message})=>{ if (/error/i.test(message)) console.warn("FFmpeg:",message); });
  }
  const coreURL=new URL("../vendor/ffmpeg-core/ffmpeg-core.js?v="+ASSET_VERSION,import.meta.url).href;
  const wasmURL=new URL("../vendor/ffmpeg-core/ffmpeg-core.wasm?v="+ASSET_VERSION,import.meta.url).href;
  const workerURL=new URL("../vendor/ffmpeg/esm/worker.js?v="+ASSET_VERSION,import.meta.url).href;
  setProgress("Preparing FFmpeg engine…",2,"Build "+ASSET_VERSION+" · FFmpeg Core 0.12.6 · Checking the core, WebAssembly, and worker files.");
  const [coreSize,wasmSize,workerSize]=await Promise.all([
    checkFFmpegAsset(coreURL,"FFmpeg Core JavaScript"),
    checkFFmpegAsset(wasmURL,"FFmpeg WebAssembly"),
    checkFFmpegAsset(workerURL,"FFmpeg browser worker")
  ]);
  setProgress("Initializing FFmpeg WebAssembly…",12,"Build "+ASSET_VERSION+" · Core "+(coreSize?Math.ceil(coreSize/1024)+" KB":"found")+", WASM "+(wasmSize?(wasmSize/1024/1024).toFixed(1)+" MB":"found")+", worker "+(workerSize?Math.ceil(workerSize/1024)+" KB":"found")+". Starting the browser worker.");
  let timeoutId;
  try {
    await Promise.race([
      ffmpeg.load({coreURL,wasmURL,classWorkerURL:workerURL}),
      new Promise((_,reject)=>{timeoutId=setTimeout(()=>reject(new Error("FFmpeg initialization timed out after 90 seconds. Reload the page and try again. If it repeats, check the browser console for worker or WebAssembly errors.")),90000);})
    ]);
  } finally {
    clearTimeout(timeoutId);
  }
  ffmpegReady=true;
}
function safeBaseName(name) {return name.replace(/\.mp4$/i,"").replace(/[^a-z0-9_-]+/gi,"-").replace(/^-+|-+$/g,"")||"video";}
async function processClips(clips) {
  if (!sourceFile || !clips.length || busy) return;
  busy=true; els.split.disabled=true; els.add.disabled=true;
  els.video.pause(); els.results.classList.add("hidden"); els.resultItems.innerHTML="";
  try {
    await initFFmpeg();
    const inputName="source.mp4";
    await ffmpeg.writeFile(inputName,new Uint8Array(await sourceFile.arrayBuffer()));
    const baseName=safeBaseName(sourceFile.name);
    for (let i=0;i<clips.length;i++) {
      const clip=clips[i], outputName="clip-"+(i+1)+".mp4";
      const seconds=clip.end-clip.start;
      const mode=document.querySelector('input[name="cut-mode"]:checked').value;
      setProgress("Creating clip "+(i+1)+" of "+clips.length,0,"Cutting "+timeText(clip.start)+" to "+timeText(clip.end)+".");
      let args;
      if (mode==="fast") {
        args=["-ss",String(clip.start),"-i",inputName,"-t",String(seconds),"-map","0","-c","copy","-avoid_negative_ts","make_zero",outputName];
      } else {
        const filter=cropFilter();
        args=["-i",inputName,"-ss",String(clip.start),"-t",String(seconds),"-map","0:v:0","-map","0:a?",...(filter?["-vf",filter]:[]),"-c:v","libx264","-preset","ultrafast","-crf","20","-c:a","aac","-b:a","192k","-movflags","+faststart",outputName];
      }
      const exitCode=await ffmpeg.exec(args);
      if (exitCode!==0) throw new Error("FFmpeg could not create clip "+(i+1)+". Try Fast cut or another MP4 file.");
      const data=await ffmpeg.readFile(outputName);
      const blob=new Blob([data.buffer],{type:"video/mp4"});
      const url=URL.createObjectURL(blob);
      const filename=baseName+"-clip-"+String(i+1).padStart(2,"0")+(cropEnabled&&cropRect?"-cropped":"")+".mp4";
      addResult(filename,url,blob.size,clip);
      await ffmpeg.deleteFile(outputName);
      setProgress("Created clip "+(i+1)+" of "+clips.length,(i+1)/clips.length*100,"You can download each clip below.");
    }
    await ffmpeg.deleteFile(inputName);
    els.results.classList.remove("hidden");
    els.results.scrollIntoView({behavior:"smooth",block:"nearest"});
    showToast(clips.length+" clip"+(clips.length===1?"":"s")+" created successfully.");
    queuedClips=[]; renderQueue();
  } catch(error) {
    console.error(error);
    setProgress("Could not finish",0,error.message||"An unexpected error occurred.");
    showToast("Video processing failed. See the message below.");
  } finally {
    busy=false; els.split.disabled=false; els.add.disabled=false;
  }
}
function addResult(filename,url,size,clip) {
  const row=document.createElement("div");row.className="result-item";
  const info=document.createElement("div");
  const title=document.createElement("strong");title.textContent=filename;
  const meta=document.createElement("small");meta.textContent=(size/1024/1024).toFixed(2)+" MB · "+timeText(clip.end-clip.start);
  info.append(title,meta);
  const link=document.createElement("a");link.href=url;link.download=filename;link.textContent="Download ↓";
  row.append(info,link);els.resultItems.append(row);
}
els.split.addEventListener("click",()=>{
  try {const clips=queuedClips.length?queuedClips.slice():[currentClip()];processClips(clips);}
  catch(error){els.error.textContent=error.message;}
});
window.addEventListener("beforeunload",()=>{
  if (els.video.src.startsWith("blob:")) URL.revokeObjectURL(els.video.src);
});
