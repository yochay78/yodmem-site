/* טופס משלוח לפני תשלום: סל > פרטי משלוח > תשלום (QR במחשב, קישור בטלפון, PayPal) > תודה */
(function(){
var d=document.getElementById("cart"),cart=window.ymCart,bit=document.getElementById("cpay"),pp=document.getElementById("cpp");
if(!d||!cart||!bit||!d.showModal)return;
var KEY="a92f715d-4f1e-4f1b-b203-43bba4490006";
var mob=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&matchMedia("(pointer:coarse)").matches);
var method="bit",sentSig="",ref="",busy=false;
var st=document.createElement("style");
st.textContent='#cart .ko{display:none}#cart[data-step=form] .ko-form,#cart[data-step=pay] .ko-pay,#cart[data-step=done] .ko-done{display:block}'+
'#cart[data-step=form] #cl,#cart[data-step=form] #cs,#cart[data-step=form] #ce,#cart[data-step=pay] #cl,#cart[data-step=pay] #cs,#cart[data-step=pay] #ce,#cart[data-step=done] #cl,#cart[data-step=done] #cs,#cart[data-step=done] #ce{display:none}'+
'#cart .ko label{display:block;text-align:right;font-size:16px;margin:12px 0 4px}#cart .ko input.ki{width:100%;box-sizing:border-box;height:48px;font-size:16px;padding:0 12px;border:1px solid #8a7d70;border-radius:10px;background:#fff;color:#1d1a18;text-align:right}'+
'#cart .ko input.ki[aria-invalid=true]{border-color:#a32d2d}#cart .ker{color:#a32d2d;font-size:14px;margin:2px 0 0;text-align:right}#cart .ker:empty{display:none}'+
'#cart .ko .btn{width:100%;margin-top:18px}#cart .ko .btn[hidden]{display:none}#cart .kb{display:block;margin:6px auto 0;min-height:44px;padding:0 12px;background:none;border:0;color:#5a4f46;font-size:15px;text-decoration:underline;text-underline-offset:4px;cursor:pointer}'+
'#cart .ksum{font-size:26px;font-weight:500;margin:4px 0 10px}#cart .kwarn{background:#fdf0e6;border:1px solid #d9a679;border-radius:10px;padding:10px 12px;text-align:right;font-size:15px;color:#1d1a18}#cart .ko img{display:block;margin:0 auto 10px}#cart .ko [hidden]{display:none}';
document.head.appendChild(st);
var w=document.createElement("div");
w.innerHTML='<form class="ko ko-form" novalidate>'+
'<label for="kn">שם מלא</label><input class="ki" id="kn" name="name" type="text" autocomplete="name" maxlength="80" aria-describedby="kne"><p class="ker" id="kne" aria-live="polite"></p>'+
'<label for="kt">טלפון</label><input class="ki" id="kt" name="tel" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" aria-describedby="kte"><p class="ker" id="kte" aria-live="polite"></p>'+
'<label for="ka">כתובת למשלוח</label><input class="ki" id="ka" name="address" type="text" autocomplete="street-address" maxlength="200" placeholder="רחוב, מספר, יישוב" aria-describedby="kae"><p class="ker" id="kae" aria-live="polite"></p>'+
'<input type="text" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">'+
'<button class="btn" id="kgo" type="submit"></button><button class="kb" type="button" data-ko="cart">חזרה לסל</button></form>'+
'<div class="ko ko-pay"><p id="kok">פרטי המשלוח נשמרו. נשאר רק לשלם.</p><p class="kwarn" id="kbad" hidden></p>'+
'<p class="ksum" id="ksum"></p><div id="kqr" hidden><p>סרקו את הקוד עם הטלפון והזינו את הסכום בביט.</p><img src="/img/bit-qr.png" alt="קוד QR לתשלום בביט" width="200" height="200" loading="lazy"></div>'+
'<p id="kmob" hidden>בביט מזינים את הסכום הזה ומאשרים.</p>'+
'<a class="btn" id="kpay" rel="noopener"></a><button class="kb" type="button" data-ko="done" id="kpaid">שילמתי</button><button class="kb" type="button" data-ko="form">תיקון פרטי המשלוח</button></div>'+
'<div class="ko ko-done"><p id="kth"></p><p id="kst">הספרים יישלחו אחרי אישור התשלום אל:</p><p id="kad" style="font-weight:500"></p><p class="kwarn" id="knot" hidden>פרטי המשלוח לא הגיעו אלינו. אם לא כתבתם אותם בהערה לתשלום, אפשר לשלוח אותם ב<a href="/contact.html" style="text-decoration:underline">צור קשר</a>.</p></div>';
var box=d.querySelector(".cbox");while(w.firstChild)box.appendChild(w.firstChild);
function $(i){return document.getElementById(i)}
var f=box.querySelector("form.ko-form"),title=$("ct"),T={cart:"סל הקניות",form:"לאן לשלוח את הספרים?",pay:"",done:"תודה, ההזמנה אצלנו"};
function ga(n,o){try{gtag("event",n,o||{})}catch(e){}}
function step(s){d.dataset.step=s;title.textContent=s==="pay"?(method==="bit"?"תשלום בביט":"תשלום ב־PayPal"):T[s];d.scrollTop=0}
function start(m){method=m;$("kgo").textContent="המשך לתשלום, "+cart.total()+" ₪";step("form");ga("begin_checkout",{currency:"ILS",value:cart.total(),method:m});if(!mob)$("kn").focus()}
function pay(ok){
 var tot=cart.total(),isBit=method==="bit";
 $("ksum").textContent=tot+" ₪";$("kok").hidden=!ok;$("kbad").hidden=ok;
 if(!ok)$("kbad").textContent="הפרטים לא נשלחו אלינו בגלל תקלה. אפשר לשלם כרגיל, ובהערה לתשלום לכתוב את שמות הספרים ואת הכתובת: "+$("ka").value.trim();
 $("kqr").hidden=!(isBit&&!mob);$("kmob").hidden=!(isBit&&mob);
 var a=$("kpay");a.hidden=isBit&&!mob;a.href=isBit?bit.href:pp.href;a.textContent=isBit?"פתיחת ביט לתשלום":"מעבר לתשלום ב־PayPal";
 step("pay")}
function bad(i,m){$(i+"e").textContent=m;$(i).setAttribute("aria-invalid",m?"true":"false");return !!m}
["kn","kt","ka"].forEach(function(i){$(i).addEventListener("input",function(){bad(i,"")})});
d.addEventListener("click",function(e){
 var t=e.target.closest&&e.target.closest("#cpay,#cpp,[data-ko]");if(!t)return;
 if(t===bit||t===pp){e.preventDefault();start(t===bit?"bit":"paypal");return}
 var s=t.dataset.ko;
 if(s==="done"){$("kth").textContent="תודה "+$("kn").value.trim()+".";$("kad").textContent=$("ka").value.trim();step("done");var got=!!sentSig;$("kst").hidden=$("kad").hidden=!got;$("knot").hidden=got;if(!got)title.textContent="תודה";cart.clear();ref="";sentSig="";ga("order_marked_paid",{method:method});return}
 step(s)});
d.addEventListener("close",function(){step("cart")});
f.addEventListener("submit",function(e){
 e.preventDefault();if(busy)return;
 var n=$("kn").value.trim(),t=$("kt").value.trim(),a=$("ka").value.trim();
 var b1=bad("kn",n.length<2?"נא למלא שם מלא.":""),b2=bad("kt",t.replace(/\D/g,"").length<9?"נא למלא מספר טלפון תקין.":""),b3=bad("ka",a.length<5?"נא למלא כתובת למשלוח.":"");
 if(b1||b2||b3){$(b1?"kn":b2?"kt":"ka").focus();return}
 var tot=cart.total(),items=cart.items(),sig=[n,t,a,items,tot,method].join("|");
 if(sig===sentSig){pay(true);return}
 var upd=!!ref;if(!ref)ref=String(Math.floor(1000+Math.random()*9000));
 var go=$("kgo"),lbl=go.textContent;busy=true;go.textContent="שומר את הפרטים...";
 var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},10000);
 function end(ok){clearTimeout(tm);busy=false;go.textContent=lbl;if(ok)sentSig=sig;if(!d.open)return;pay(ok);ga(ok?"order_details_sent":"order_details_failed",{method:method})}
 fetch("https://api.web3forms.com/submit",{method:"POST",signal:ctl?ctl.signal:undefined,headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({
  access_key:KEY,subject:(upd?"עדכון להזמנה ":"הזמנה ממתינה לתשלום ")+ref+": "+n+", "+tot+" ₪",from_name:"חנות יוד מם",
  "שם":n,"טלפון":t,"כתובת למשלוח":a,"ספרים":items,"סכום כולל משלוח":tot+" ₪","אמצעי תשלום":method==="bit"?"ביט":"PayPal","מספר הזמנה":ref,"חשוב":"לשלוח רק אחרי שהתשלום התקבל",botcheck:f.botcheck.value})
 }).then(function(r){return r.json()}).then(function(j){end(!!j.success)}).catch(function(){end(false)})});
step("cart");
})();
