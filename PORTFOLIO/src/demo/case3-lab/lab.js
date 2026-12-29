(function(){
'use strict';
var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- chiều cao cho trang mẹ ---------- */
function report(){ if(window.parent!==window){ window.parent.postMessage({type:'marketing-lab-height',height:Math.ceil(document.querySelector('.lab').getBoundingClientRect().height)+8},'*'); } }
var ht; function reqH(){ clearTimeout(ht); report(); ht=setTimeout(report,120); }
if('ResizeObserver' in window) new ResizeObserver(reqH).observe(document.body);
window.addEventListener('load',reqH);

/* ---------- tab ---------- */
var tabs=[].slice.call(document.querySelectorAll('.lab-tab'));
function sel(st,focus){
  tabs.forEach(function(t){var on=t.dataset.st===st;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;$('p-'+t.dataset.st).hidden=!on;if(on&&focus)t.focus();});
  reqH();
}
tabs.forEach(function(t,i){
  t.addEventListener('click',function(){sel(t.dataset.st)});
  t.addEventListener('keydown',function(e){var k=e.key,j=i;
    if(k==='ArrowRight')j=(i+1)%tabs.length;else if(k==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;else if(k==='Home')j=0;else if(k==='End')j=tabs.length-1;else return;
    e.preventDefault();sel(tabs[j].dataset.st,true);});
});
window.addEventListener('message',function(e){var d=e.data||{};if(d.type==='marketing-lab-station'&&$('p-'+d.station)){sel(d.station);if(d.open==='report'&&d.station==='readiness')showReport(true);}});

/* ================= 01 · 1AI ================= */
var M=$('cwM');
function bub(html,who){var d=document.createElement('div');d.className='cw-b '+(who==='u'?'u':'bot');d.innerHTML=html;M.appendChild(d);M.scrollTop=M.scrollHeight;reqH();return d}
function trace(i,k,r,a){[['trI',i],['trK',k],['trR',r],['trA',a]].forEach(function(p){var el=$(p[0]);el.textContent=p[1];var c=el.parentNode;c.classList.remove('flash');void c.offsetWidth;c.classList.add('flash');setTimeout(function(){c.classList.remove('flash')},700)});$('trP').textContent='Luồng xử lý được cập nhật theo tình huống bạn vừa chọn.';}
function reply(fn){ if(RM){fn();return} var t=document.createElement('div');t.className='cw-b bot cw-typing';t.setAttribute('aria-label','1AI đang trả lời');t.innerHTML='<i></i><i></i><i></i>';M.appendChild(t);M.scrollTop=M.scrollHeight;setTimeout(function(){t.remove();fn()},650); }
var SC={
  demo:function(){bub('Tôi có thể hỗ trợ đặt lịch demo. Bạn cho tôi biết quy mô doanh nghiệp và nhu cầu chính để điều phối đúng tư vấn viên nhé.');trace('Đặt lịch demo','Thông tin sản phẩm · Demo context','Qualification · Validation','Xác định quy mô → nhu cầu → chuyển demo')},
  solution:function(){bub('Để tư vấn phù hợp, doanh nghiệp của bạn hiện có khoảng bao nhiêu nhân sự và đang ưu tiên bài toán nào: nhân sự, công việc hay CRM?');trace('Tư vấn giải pháp','Thông tin giải pháp · ICP context','Qualification · Context validation','Xác định quy mô → làm rõ nhu cầu → gợi ý giải pháp')},
  price:function(){bub('Bảng giá phụ thuộc phạm vi sử dụng và quy mô. Bạn cho tôi biết số lượng nhân sự dự kiến và nhóm giải pháp quan tâm nhé.');trace('Bảng giá','Pricing · Thông tin sản phẩm','Pricing rules · Qualification','Thu thập quy mô → phạm vi → hướng tư vấn phù hợp')},
  support:function(){bub('<span class="t">HDSD / Hỗ trợ kỹ thuật</span>Bạn muốn trải nghiệm luồng nào?<div class="acts"><button type="button" data-sc="guide">Tra cứu hướng dẫn</button><button type="button" data-sc="ticket">Tạo Ticket hỗ trợ</button></div>');trace('HDSD / Hỗ trợ kỹ thuật','Knowledge Base · Tài liệu HDSD','Intent routing · Knowledge retrieval','Chọn tra cứu hướng dẫn hoặc tạo Ticket')},
  guide:function(){bub('<span class="t">Tra cứu hướng dẫn sử dụng</span>1AI xác định chức năng bạn đang hỏi, tìm phần tài liệu liên quan trong knowledge base và trả về hướng dẫn ngắn gọn. Nếu vấn đề cần xử lý trực tiếp, hệ thống chuyển sang luồng Ticket.<div class="acts"><button type="button" data-sc="ticket">Tiếp tục: xem cách tạo Ticket →</button></div>');trace('Tra cứu HDSD','Knowledge Retrieval / RAG · Tài liệu HDSD','Intent detection · Retrieve relevant context','Trả hướng dẫn phù hợp → nếu cần xử lý: tạo Ticket')},
  ticket:function(){bub('<span class="t">Luồng tạo Ticket hỗ trợ</span><ol><li><b>Mở phân hệ Hỗ trợ:</b> trong menu chính, vào nhóm ADVANCE và chọn Hỗ trợ.</li><li><b>Tạo mới → Ticket:</b> chọn biểu tượng Tạo mới ở góc trên bên trái, sau đó chọn Ticket.</li><li><b>Điền thông tin yêu cầu:</b> chọn loại yêu cầu, mô tả nội dung và đính kèm tài liệu liên quan nếu cần.</li><li><b>Nhấn Cập nhật:</b> gửi Ticket để bộ phận hỗ trợ tiếp nhận và xử lý.</li></ol>');trace('Tạo Ticket hỗ trợ','Tài liệu HDSD hệ thống','Support routing · Không hứa thời gian xử lý','Hỗ trợ → Tạo mới → Ticket → Điền thông tin → Cập nhật')}
};
var LBL={demo:'Đặt lịch demo miễn phí',solution:'Tư vấn giải pháp',price:'Bảng giá',support:'HDSD phần mềm',guide:'Tra cứu hướng dẫn',ticket:'Tạo Ticket hỗ trợ'};
M.addEventListener('click',function(e){var b=e.target.closest('[data-sc]');if(!b)return;var k=b.dataset.sc;bub(esc(LBL[k]),'u');reply(SC[k]);});
$('cwF').addEventListener('submit',function(e){e.preventDefault();var i=$('cwI'),v=i.value.trim();if(!v)return;bub(esc(v),'u');i.value='';var l=v.toLowerCase();function has(){for(var a=0;a<arguments.length;a++)if(l.indexOf(arguments[a])>-1)return true;return false}
  reply(function(){ if(has('giá','chi phí','price','pricing','cost'))SC.price();else if(has('demo','lịch','book','schedule'))SC.demo();else if(has('hướng dẫn','sử dụng','hdsd','ticket','hỗ trợ','guide','how to','help','support','manual'))SC.support();else if(has('tư vấn','giải pháp','nhân sự','crm','quy trình','advice','consult','solution','hr','process','workflow'))SC.solution();else bub('Bản demo portfolio hiện mô phỏng 4 nhóm tình huống chính: đặt lịch demo, tư vấn giải pháp, bảng giá và HDSD phần mềm. Bạn có thể chọn một quick action bên dưới để xem luồng đại diện.'); });
});

/* ================= 02 · AI Readiness ================= */
var STEPS=[
  {t:'Thông tin doanh nghiệp',q:function(){return D.A.filter(function(q){return q.id==='A1'||q.id==='A3'})},d:0},
  {t:'Nền tảng & Năng lực số',q:function(){return pick(['B1','B3','B5','B6','B7'])},d:1},
  {t:'Đặc thù vận hành theo quy mô',q:function(){var g=D.C[A.A3];return g?g.questions.slice(0,2).map(function(q){return Object.assign({type:'single',groupName:g.groupName},q)}):[]},d:2},
  {t:'Rào cản & Ưu tiên',q:function(){return D.BC.filter(function(q){return q.id==='B10'})},d:3}
];
var DISP=['Thông tin doanh nghiệp','Nền tảng & Năng lực số','Đặc thù theo quy mô','Rào cản & Ưu tiên'];
function pick(ids){var all=D.B.concat(D.BC);return ids.map(function(id){return all.filter(function(q){return q.id===id})[0]})}
var SAMPLE={A1:'Doanh nghiệp demo',A2:'region_hn',A3:'size_101_300',A4:'exploring',B1:1,B2:2,B3:1,B4:1,B5:1,B6:1,B7:0,B8:1,B9:1,C1:2,C2:1,C3:1,B10:['b10_data','b10_start'],B11:null,B12:''};
var A; function reset(){A=JSON.parse(JSON.stringify(SAMPLE));var b11=D.BC.filter(function(q){return q.id==='B11'})[0];A.B11=b11?b11.options.slice(0,2).map(function(o){return o.value}):[];}
reset();
var si=0;
function show(id){['arIntro','arSurvey','arThanks','arReport'].forEach(function(x){$(x).hidden=x!==id});$('ar').classList.toggle('is-rp',id==='arReport');reqH();}
function top(){var r=$('ar').getBoundingClientRect(); if(r.top<0&&window.parent!==window){window.parent.postMessage({type:'marketing-lab-scroll',offset:$('p-readiness').offsetTop},'*')}}
function steps(){var cur=STEPS[si].d;$('arSteps').innerHTML=DISP.map(function(t,i){var c=i<cur?'is-done':(i===cur?'is-on':'');return '<li class="'+c+'"'+(i===cur?' aria-current="step"':'')+'><i>'+(i<cur?'✓':i+1)+'</i>'+esc(t)+'</li>'}).join('');}
function qHtml(q,n){
  var type=q.type||(q.options?'single':'text'),h='<div class="ar-q" data-q="'+q.id+'"><span class="ar-q__l" id="ql_'+q.id+'"><em>Câu '+n+':</em>'+esc(q.label)+'</span>';
  if(q.hint)h+='<span class="ar-q__hint">'+esc(q.hint)+'</span>';
  if(type==='text')h+='<input class="ar-in" data-q="'+q.id+'" aria-labelledby="ql_'+q.id+'" placeholder="'+esc(q.placeholder||'')+'" value="'+esc(A[q.id]||'')+'">';
  else if(type==='textarea')h+='<textarea class="ar-in" data-q="'+q.id+'" aria-labelledby="ql_'+q.id+'" placeholder="'+esc(q.placeholder||'')+'">'+esc(A[q.id]||'')+'</textarea>';
  else{var multi=type==='multi',cur=multi?(A[q.id]||[]):A[q.id];
    if(multi)h+='<div class="ar-cnt" data-cnt="'+q.id+'">Đã chọn <b>'+cur.length+'</b>/'+(q.max||'—')+'</div>';
    h+='<div class="ar-opts" role="'+(multi?'group':'radiogroup')+'" aria-labelledby="ql_'+q.id+'">';
    q.options.forEach(function(o,i){var id='o_'+q.id+'_'+i,ch=multi?cur.indexOf(o.value)>-1:cur===o.value,dis=multi&&!ch&&cur.length>=(q.max||99);
      h+='<div class="ar-opt"><input type="'+(multi?'checkbox':'radio')+'" id="'+id+'" name="'+q.id+'" data-q="'+q.id+'" data-v="'+esc(JSON.stringify(o.value))+'"'+(ch?' checked':'')+(dis?' disabled':'')+'><label for="'+id+'"><span class="ind'+(multi?' cb':'')+'"></span><span>'+esc(o.text)+'</span></label></div>';});
    h+='</div>';}
  return h+'</div>';
}
function render(){
  var s=STEPS[si],qs=s.q(),h='<h3 class="ar-card__h">'+esc(s.t)+'</h3>';
  if(si===2&&qs[0])h+='<span class="ar-group">'+esc(qs[0].groupName)+'</span><br>';
  h+='<span class="ar-card__demo">Đã chọn sẵn câu trả lời mẫu, bạn có thể đổi.</span>';
  qs.forEach(function(q,i){h+=qHtml(q,i+1)});
  h+='<div class="ar-nav"><button type="button" class="o-btn o-btn--ghost" id="arPrev">← Quay lại</button><button type="button" class="o-btn" id="arNext">'+(si===STEPS.length-1?'Hoàn tất khảo sát':'Tiếp theo →')+'</button></div>';
  $('arCard').innerHTML=h;steps();reqH();
}
$('arCard').addEventListener('change',function(e){var el=e.target,q=el.dataset.q;if(!q)return;
  if(el.type==='radio')A[q]=JSON.parse(el.dataset.v);
  else if(el.type==='checkbox'){var v=JSON.parse(el.dataset.v),arr=A[q]||[];if(el.checked){if(arr.indexOf(v)<0)arr.push(v)}else arr=arr.filter(function(x){return x!==v});A[q]=arr;
    var box=el.closest('.ar-q'),max=(D.BC.filter(function(x){return x.id===q})[0]||{}).max||99;box.querySelectorAll('input[type=checkbox]').forEach(function(c){c.disabled=!c.checked&&arr.length>=max});box.querySelector('[data-cnt] b').textContent=arr.length;}
});
$('arCard').addEventListener('input',function(e){var el=e.target;if(el.dataset.q&&(el.tagName==='TEXTAREA'||el.type!=='radio'&&el.type!=='checkbox'))A[el.dataset.q]=el.value;});
$('arCard').addEventListener('click',function(e){
  if(e.target.id==='arPrev'){if(si===0)show('arIntro');else{si--;render();top();}}
  if(e.target.id==='arNext'){if(si===STEPS.length-1){show('arThanks');top();}else{si++;render();top();}}
});
$('arStart').addEventListener('click',function(){si=0;render();show('arSurvey');});
$('arSample').addEventListener('click',function(){showReport(true)});
$('arToReport').addEventListener('click',function(){showReport(false)});

/* điểm: quy đổi giản lược cho demo (không phải công thức thật) */
var G=[
  {n:'Vận hành & Tích hợp',ax:'Vận hành',q:['B1'],plan:'gen'},
  {n:'Năng suất & Quy trình',ax:'Năng suất',q:['C1','C2'],plan:'gen'},
  {n:'Quản trị nội bộ',ax:'Quản trị',q:['B6'],plan:'org'},
  {n:'Dữ liệu & Ra quyết định',ax:'Dữ liệu',q:['B3'],plan:'data'},
  {n:'AI & Tự động hóa',ax:'AI & Auto',q:['B7'],plan:'ai'},
  {n:'Bán hàng & CRM',ax:'CRM',q:['B5'],plan:'crm'}
];
var PLAN={
  crm:['Số hóa & tự động hóa quy trình CRM, Bán hàng',['Định nghĩa lại CRM: từ "kho dữ liệu khách hàng" thành "công cụ vận hành bán hàng theo hành trình" — mỗi giai đoạn có hành động chuẩn, có người chịu trách nhiệm, có thời hạn.','Đặt AI vào vai trò trợ lý cho sale thay vì để sale tự nhớ: gợi ý hành động tiếp theo, chấm độ ưu tiên cơ hội, phát hiện khách hàng nguội.','Lộ trình 8 tuần — tuần 1–2 chuẩn hóa dữ liệu, tuần 3–4 thiết lập automation, tuần 5–8 đào tạo và vận hành thử.']],
  org:['Xây dựng văn hóa AI & chuẩn hóa sử dụng AI nội bộ',['Đặt AI ở tầng tổ chức thay vì cá nhân: có người chịu trách nhiệm điều phối, có bộ hướng dẫn dùng AI cho từng phòng ban (tình huống, mẫu câu lệnh, quy định bảo mật).','Coi AI là năng lực cốt lõi của nhân sự, không phải kỹ năng cộng thêm: tổ chức đào tạo 4 tuần kết hợp thực hành theo tình huống thực tế.','Đo lường AI như đo lường KPI: có một nơi tập trung theo dõi tần suất, kết quả và tác động đến năng suất theo từng phòng ban.']],
  data:['Tích hợp dữ liệu, ra quyết định trên dữ liệu cập nhật ngay',['Chuyển từ "báo cáo định kỳ" sang "dashboard real-time": dữ liệu vận hành tự chảy về một nơi duy nhất, không qua bước tổng hợp tay.','Tập trung vào 5 chỉ số quan trọng nhất — doanh thu/đơn hàng, năng suất sản xuất, tồn kho, công nợ, hiệu suất nhân sự — có cảnh báo tự động khi vượt ngưỡng.','Xây văn hóa "dữ liệu trước, ý kiến sau" trong các buổi giao ban — biến dashboard thành công cụ ra quyết định, không chỉ là báo cáo.']],
  ai:['Xây dựng cách dùng AI có kiểm soát',['Xác định use case theo phòng ban.','Thiết lập hướng dẫn và nguyên tắc bảo mật.','Theo dõi tác động lên năng suất.']],
  gen:['Chuẩn hóa & tự động hóa vùng ưu tiên',['Chuẩn hóa dữ liệu / quy trình đầu vào.','Chọn 1–2 use case có thể đo lường.','Thiết lập owner và mốc review.']]
};
var LV=['Khởi đầu (Reactive)','Xây dựng Nền tảng (Structured)','Tích hợp & Tự động hóa (Integrated)','Dẫn dắt bởi Dữ liệu (AI-Driven)'];
function optText(id){var all=D.B.slice();Object.keys(D.C).forEach(function(k){all=all.concat(D.C[k].questions)});var hit=null;
  if(/^C/.test(id)){var g=D.C[A.A3];if(g)g.questions.forEach(function(q){if(q.id===id)hit=q})}else all.forEach(function(q){if(q.id===id)hit=q});
  if(!hit)return'';var o=hit.options.filter(function(o){return o.value===A[id]})[0];return o?o.text:'';}
function grade(p){return p>=75?'Tốt':p>=60?'Khá':p>=55?'Trên trung bình':p>=45?'Trung bình':p>=35?'Cần cải thiện':'Cần ưu tiên'}
function radar(vals){var cx=150,cy=140,R=92,n=6,pt=function(i,r){var a=-Math.PI/2+i*2*Math.PI/n;return [cx+r*Math.cos(a),cy+r*Math.sin(a)]};
  var s='<svg class="rp-radar" viewBox="-34 0 368 280" role="img" aria-label="Biểu đồ năng lực 6 nhóm">';
  [1,.66,.33].forEach(function(k){s+='<polygon points="'+[0,1,2,3,4,5].map(function(i){return pt(i,R*k).join(',')}).join(' ')+'" fill="'+(k===1?'#FAFAFB':'none')+'" stroke="#E2E4EA"/>'});
  for(var i=0;i<n;i++){var p=pt(i,R);s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+p[0]+'" y2="'+p[1]+'" stroke="#ECEEF2"/>';}
  s+='<polygon points="'+vals.map(function(v,i){return pt(i,R*v/100).join(',')}).join(' ')+'" fill="rgba(240,80,10,.18)" stroke="#F0500A" stroke-width="2"/>';
  vals.forEach(function(v,i){var p=pt(i,R*v/100);s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5" fill="#F0500A"/>'});
  G.forEach(function(g,i){var p=pt(i,R+22),anc=Math.abs(p[0]-cx)<4?'middle':(p[0]>cx?'start':'end');s+='<text x="'+p[0]+'" y="'+(p[1]+4)+'" text-anchor="'+anc+'" font-size="11.5" font-weight="600" fill="#1D232E">'+esc(g.ax)+'</text>'});
  return s+'</svg>';}
function showReport(sample){
  if(sample)reset();
  var vals=G.map(function(g){var t=0,c=0;g.q.forEach(function(id){if(typeof A[id]==='number'){t+=A[id];c++}});return c?Math.round(t/(c*3)*1000)/10:0});
  var score=Math.round(vals.reduce(function(a,b){return a+b},0)/vals.length),lv=score<=25?0:score<=50?1:score<=75?2:3;
  var ord=vals.map(function(v,i){return i}).sort(function(a,b){return vals[b]-vals[a]}),hi=ord[0],lo=ord.slice(-2).reverse();
  var fmt=function(v){return (Math.round(v*10)/10)+'%'};
  var plans=[],used={};ord.slice().reverse().forEach(function(i){var k=G[i].plan;if(!used[k]&&plans.length<3){used[k]=1;plans.push(i)}});
  var co=esc((A.A1||'').trim()||'Doanh nghiệp demo');
  var h='<div class="rp-bar"><img class="o-logo" src="'+document.querySelector('.o-logo').src+'" alt="1Office" width="80" height="26"><div class="rp-bar__a"><span class="rp-chip" aria-hidden="true">⤴ <span>Chia sẻ</span></span><span class="rp-chip" aria-hidden="true">⤓ <span>Tải PDF</span></span></div></div><div class="rp-w">';
  h+='<div class="rp-hero"><div><p class="rp-k">Báo cáo đánh giá mức độ sẵn sàng AI &amp; Automation</p><p class="rp-co">'+co+'</p><p class="rp-score">'+score+'<small>/100</small></p><p class="rp-fn">Bản demo quy đổi điểm giản lược từ câu trả lời; không dùng công thức chấm điểm gốc.</p></div>';
  h+='<ol class="rp-lv" role="list">'+LV.map(function(t,i){return '<li class="'+(i===lv?'is-on':'')+'"><i>'+(i+1)+'</i><span>'+esc(t)+(i===lv?'<em>Vị trí hiện tại</em>':'')+'</span></li>'}).join('')+'</ol></div>';
  h+='<div class="rp-sec"><h3 class="rp-h2">Bức tranh <span>tổng quan</span></h3><p class="rp-sub">Vị trí của doanh nghiệp bạn trên hành trình AI và những điểm cần ưu tiên</p>';
  h+='<div class="rp-sw"><div><b class="k">ĐIỂM MẠNH</b><b>'+esc(G[hi].n)+'</b> đạt <b>'+fmt(vals[hi])+'</b>.</div><div><b class="k">ĐIỂM YẾU</b><b>'+esc(G[lo[0]].n)+'</b> ('+fmt(vals[lo[0]])+') và <b>'+esc(G[lo[1]].n)+'</b> ('+fmt(vals[lo[1]])+').</div></div>';
  h+='<div class="rp-ch"><div class="rp-box"><h4>Điểm số 6 nhóm năng lực</h4>'+G.map(function(g,i){return '<div class="rp-row"><span>'+esc(g.n)+'</span><span class="rp-track"><span style="width:'+vals[i]+'%"></span></span><b>'+fmt(vals[i])+'</b></div>'}).join('')+'</div>';
  h+='<div class="rp-box"><h4>Biểu đồ năng lực tổng thể</h4>'+radar(vals)+'<div class="rp-leg"><span>Điểm thực tế của doanh nghiệp</span><span>Mục tiêu lý tưởng (100%)</span></div></div></div></div>';
  h+='<div class="rp-sec"><h3 class="rp-h2">Đánh giá từng nhóm <span>năng lực</span></h3><p class="rp-sub">Ưu điểm và điểm cần cải thiện theo từng lĩnh vực.</p><div class="rp-gr">';
  G.forEach(function(g,i){h+='<div class="rp-gc'+(vals[i]<45?' low':'')+'"><div class="rp-gc__h"><b>'+esc(g.n)+'</b><span>'+grade(vals[i])+'<em>'+fmt(vals[i])+'</em></span></div><p>'+esc(optText(g.q[0]))+'</p></div>'});
  h+='</div></div><div class="rp-sec rp-plan"><h3 class="rp-h2">Kế hoạch hành động <span>ưu tiên</span></h3><p class="rp-sub">Những hạng mục cần ưu tiên triển khai nhằm tháo gỡ những “nút thắt” trong vận hành doanh nghiệp.</p>';
  plans.forEach(function(i,k){var p=PLAN[G[i].plan];h+='<div class="rp-pi"><i>'+(k+1)+'</i><div><h5>'+esc(p[0])+'</h5><p>Hiện trạng (<span>'+esc(G[i].n)+'</span> · '+fmt(vals[i])+'): <span>'+esc(optText(G[i].q[0]))+'</span></p><span class="k">KHUYẾN NGHỊ</span><ul>'+p[1].map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div></div>'});
  h+='</div><div class="rp-sec rp-cta"><h3 class="rp-h2">Đã đến lúc doanh nghiệp cần <span>một bước tiến mới</span></h3><p>Mỗi chỉ số trong bản đánh giá đều mở ra cơ hội để doanh nghiệp bứt phá mạnh mẽ hơn. Thấu hiểu những rào cản hiện tại, 1Office mang đến giải pháp quản trị doanh nghiệp tổng thể tích hợp AI, giúp bạn chuyển hóa mọi thách thức thành lợi thế cạnh tranh. Khám phá ngay các đề xuất tối ưu dành riêng cho <b>'+co+'</b> dưới đây.</p>';
  h+='<div class="rp-pr"><div><b><i>◔</i>1CRM</b><p>CRM thông minh tự động phân nhóm khách hàng, nhắc việc theo từng bước bán hàng và AI gợi ý hành động cho từng giai đoạn.</p></div><div><b><i>◎</i>1WORK</b><p>Nền tảng workflow trung tâm chuẩn hóa quy trình AI nội bộ, tự động hóa và đo lường hiệu quả theo từng phòng ban.</p></div><div><b><i>▦</i>1OFFICE</b><p>Nền tảng quản trị doanh nghiệp tổng thể: hợp nhất nhân sự – vận hành – bán hàng vào một hệ thống và dashboard real-time cho lãnh đạo.</p></div></div>';
  h+='<div class="rp-end"><button type="button" class="o-btn o-btn--ghost" id="arEdit">← Chỉnh câu trả lời</button><button type="button" class="o-btn o-btn--soft" id="arAgain">Làm lại từ đầu</button></div></div></div>';
  $('arReport').innerHTML=h;show('arReport');top();
  if(!RM){var bars=$('arReport').querySelectorAll('.rp-track span');bars.forEach(function(b){var w=b.style.width;b.style.width='0';requestAnimationFrame(function(){requestAnimationFrame(function(){b.style.width=w})})});}
}
$('arReport').addEventListener('click',function(e){if(e.target.id==='arEdit'){si=1;render();show('arSurvey');top();}if(e.target.id==='arAgain'){reset();show('arIntro');top();}});

/* ================= 03 · ICP (trọng số MẪU) ================= */
var W={size:{u20:[4,2],'20_50':[12,5],'50_100':[19,8],'100_300':[25,12],'300_500':[25,12],'500_1000':[25,12],'1000p':[25,12]},
  role:{leader:[45,18],hr:[38,15],ops:[32,13],it:[22,9],staff:[12,5],other:[8,3]},
  ind:{tm:[30,14],thk:[26,12],fb:[26,12],sx:[24,11],kh:[8,4]},
  st:{signed:26,trial:26,deal:26,demo:26,consulting:14,contacting:0},pain:[28,12]};
var PAIN={
 sx:['Chấm công, phân ca sản xuất xử lý thủ công','Phê duyệt nghỉ phép, tăng ca qua giấy tờ hoặc Zalo','Tính lương tăng ca, phụ cấp sản xuất phức tạp dễ sai sót','Quy trình nội bộ (đề xuất mua hàng, báo cáo sản xuất) chưa số hóa'],
 fb:['Phân ca, chấm công nhiều chi nhánh mất kiểm soát','Nhân sự thời vụ biến động cao, hồ sơ quản lý rời rạc','Tính lương theo ca, thời vụ, phụ cấp phức tạp, dễ nhầm','Quy trình nội bộ (đề xuất mua hàng, báo cáo sản xuất) chưa số hóa'],
 tm:['Phê duyệt nghỉ phép, OT qua Zalo rời rạc, thiếu lưu vết','Giao việc phân tán, khó theo dõi tiến độ & đo hiệu quả','Quy trình nội bộ (báo giá, hợp đồng, đề xuất, v.v.) thủ công, chưa được số hóa','Quản lý khách hàng, pipeline bán hàng rời rạc, dễ mất cơ hội'],
 thk:['Tính lương theo công trình, phụ cấp phức tạp, dễ sai sót','Giao việc theo dự án/công trình phân tán, khó đo hiệu quả nhân lực','Quy trình nội bộ (nghiệm thu, đề xuất, báo cáo) chưa được số hóa','Thiếu công cụ nhắc việc & theo dõi tiến độ dự án theo thời gian thực'],
 kh:['Quản lý nhân sự, chấm công, đơn từ, tính lương','Quản lý công việc, dự án, tiến độ và phối hợp nội bộ','Số hóa quy trình, phê duyệt và báo cáo nội bộ','Quản lý khách hàng, bán hàng và chăm sóc sau bán']};
function painRender(){var ind=$('industry').value,box=$('painBox');if(!PAIN[ind]){box.hidden=true;$('pain').innerHTML='';return}
  $('pain').innerHTML=PAIN[ind].concat(['Khác']).map(function(t,i){return '<label><input type="checkbox" data-core="'+(t==='Khác'?0:1)+'"><span>'+esc(t)+'</span></label>'}).join('');box.hidden=false;reqH();}
function L1(s){return s>=80?['High ICP L1','green']:s>=65?['Pass ICP L1','blue']:s>=45?['Potential Fit','amber']:['Not ICP L1','red']}
function L2(s){return s>=78?['High ICP L2','green']:s>=62?['Pass ICP L2','blue']:s>=42?['Warm / Nurture','amber']:['Not ICP L2','red']}
function calc(){
  var sz=W.size[$('size').value]||[0,0],rl=W.role[$('role').value]||[0,0],id=W.ind[$('industry').value]||[0,0];
  var cb=[].slice.call(document.querySelectorAll('#pain input:checked')),core=cb.some(function(c){return c.dataset.core==='1'}),kh=cb.some(function(c){return c.dataset.core==='0'});
  var pain=core?W.pain[0]:(kh?W.pain[1]:0),sv=$('st').value,st=W.st[sv]||0,v2=['signed','trial','deal','demo','consulting'].indexOf(sv)>-1;
  var l1=sz[0]+rl[0]+id[0],l2=v2?sz[1]+rl[1]+id[1]+pain+st:0;
  $('sSize').textContent=sz[0]+' / '+(v2?sz[1]:0);$('sRole').textContent=rl[0]+' / '+(v2?rl[1]:0);$('sInd').textContent=id[0]+' / '+(v2?id[1]:0);$('sPain').textContent=v2?pain:0;$('sSt').textContent=st;
  var a=L1(l1),b=L2(l2);$('l1').textContent=l1;$('l2').textContent=l2;$('l1L').textContent=a[0];$('l2L').textContent=b[0];$('b1').className=a[1];$('b2').className=b[1];
  var r=$('route');r.className='icp-route '+((b[1]==='green'||b[1]==='blue')?b[1]:a[1]);
  r.textContent=l2>=78?'Ưu tiên xử lý ngay: High ICP L2':l2>=62?'Đạt ICP L2: tiếp tục Sales pipeline':l1>=65?'Pass L1 nhưng L2 chưa đủ mạnh: cần khai thác/nurture':'Chưa đủ ICP: mass route hoặc nurture';
}
$('industry').addEventListener('change',function(){painRender();calc()});
['role','size','st'].forEach(function(id){$(id).addEventListener('change',calc)});
$('pain').addEventListener('change',function(e){var l=e.target.closest('label');if(l)l.classList.toggle('on',e.target.checked);calc()});
$('icpGo').addEventListener('click',function(){var r=$('route');r.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'});r.animate&&!RM&&r.animate([{transform:'scale(1)'},{transform:'scale(1.03)'},{transform:'scale(1)'}],{duration:400});});
/* lead mẫu */
$('role').value='ops';$('size').value='100_300';$('industry').value='sx';painRender();
var first=document.querySelector('#pain input');if(first){first.checked=true;first.closest('label').classList.add('on')}
calc();
})();
