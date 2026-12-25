(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(a){if(a.ep)return;a.ep=!0;const o=n(a);fetch(a.href,o)}})();const Y="https://your-energy.b.goit.study/api",Q={Muscles:"muscles","Body parts":"bodypart",Equipment:"equipment"};async function v(t,e){let n;try{n=await fetch(`${Y}${t}`,e)}catch{throw new Error("No connection to the server. Please try again later.")}const r=await n.json().catch(()=>({}));if(!n.ok)throw new Error(r.message||"Something went wrong. Please try again.");return r}function D(t,e,n){return v(t,{method:e,headers:{"Content-Type":"application/json"},body:JSON.stringify(n)})}function j(){return v("/quote")}function wt({filter:t,page:e,limit:n}){return v(`/filters?${new URLSearchParams({filter:t,page:e,limit:n})}`)}function Et({filter:t,category:e,keyword:n,page:r,limit:a}){const o=new URLSearchParams({[Q[t]]:e,page:r,limit:a});return n&&o.set("keyword",n),v(`/exercises?${o}`)}function z(t){return v(`/exercises/${t}`)}function J(t,{rate:e,email:n,review:r}){return D(`/exercises/${t}/rating`,"PATCH",{rate:e,email:n,...r&&{review:r}})}function G(t){return D("/subscription","POST",{email:t})}const K="/your-energy/assets/sprite-nilGFSfF.svg",V=/^\w+(\.\w+)?@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/,Z={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function s(t){return String(t??"").replace(/[&<>"']/g,e=>Z[e])}function u(t,e,n=e,r=""){return`<svg class="${r}" width="${e}" height="${n}" aria-hidden="true"><use href="${K}#${t}"></use></svg>`}function l(t){const e=String(t??"");return e.charAt(0).toUpperCase()+e.slice(1)}function y(t){return Number(t||0).toFixed(1)}function R(t){return V.test(t)}const $=5;function St({filter:t,name:e,imgURL:n}){return`
    <li>
      <button class="category" type="button" data-category="${s(e)}">
        <img class="category-image" src="${s(n)}" alt="" width="290" height="242" loading="lazy" />
        <span class="category-title">${s(l(e))}</span>
        <span class="category-filter">${s(t)}</span>
      </button>
    </li>`}function w(t,e){return`
    <div class="card-info-item">
      <dt>${t}:</dt>
      <dd>${s(e)}</dd>
    </div>`}function Lt(t,{removable:e=!1}={}){const{_id:n,name:r,rating:a,burnedCalories:o,time:i,bodyPart:m,target:f}=t,g=s(l(r)),b=s(n);return`
    <li class="card">
      <div class="card-top">
        <span class="card-label">Workout</span>
        ${e?`<button class="card-remove" type="button" aria-label="Remove ${g} from favorites" data-remove="${b}">${u("trash",18)}</button>`:`<span class="card-rating" role="img" aria-label="Rating ${y(a)} out of ${$}">${y(a)}${u("rate",18,18,"star is-filled")}</span>`}
        <button class="card-start" type="button" aria-label="Start ${g}" data-start="${b}">Start ${u("arrow",18)}</button>
      </div>
      <h3 class="card-title">
        <span class="card-icon">${u("runner",14,16)}</span>
        <span class="card-name">${g}</span>
      </h3>
      <dl class="card-info">
        ${w("Burned calories",`${o} / ${i} min`)}
        ${w("Body part",l(m))}
        ${w("Target",l(f))}
      </dl>
    </li>`}function W(t){return Array.from({length:$},(e,n)=>u("rate",18,18,n<Math.round(t)?"star is-filled":"star")).join("")}function B(t){return t?`Remove from favorites ${u("trash",18)}`:`Add to favorites ${u("heart",18)}`}function p(t,e){return`
    <div>
      <dt>${t}</dt>
      <dd>${s(e)}</dd>
    </div>`}function X(t,e){const{name:n,rating:r,gifUrl:a,target:o,bodyPart:i,equipment:m,popularity:f}=t,{burnedCalories:g,time:b,description:C}=t,x=s(l(n)),U=a?`<img class="details-media" src="${s(a)}" alt="How to do ${x}" width="270" height="259" />`:"";return`
    <button class="modal-close" type="button" aria-label="Close" data-close>${u("close",28)}</button>
    <div class="details">
      ${U}
      <div class="details-body">
        <h2 class="details-title" id="exercise-modal-title">${x}</h2>
        <p class="details-rating" role="img" aria-label="Rating ${y(r)} out of ${$}">
          <span>${y(r)}</span>${W(r)}
        </p>
        <dl class="details-info">
          ${p("Target",l(o))}
          ${p("Body Part",l(i))}
          ${p("Equipment",l(m))}
          ${p("Popular",f)}
          ${p("Burned calories",`${g}/${b} min`)}
        </dl>
        <p class="details-description">${s(C)}</p>
        <div class="details-actions">
          <button class="button" type="button" data-favorite>${B(e)}</button>
          <button class="button button-outline" type="button" data-rate>Give a rating</button>
        </div>
      </div>
    </div>`}function tt(){return Array.from({length:$},(t,e)=>{const n=e+1,r=n===1?"1 star":`${n} stars`;return`
      <label class="rating-star">
        <input class="visually-hidden" type="radio" name="rate" value="${n}" aria-label="${r}" />
        ${u("rate",24,24,"star")}
      </label>`}).join("")}function Tt(t){return`<p class="empty">${s(t)}</p>`}function L(t,{onClose:e}={}){const n=new AbortController,{signal:r}=n;function a(){r.aborted||(n.abort(),t.close(),document.body.classList.remove("is-locked"),e==null||e())}return t.addEventListener("click",({target:o})=>{(o===t||o.closest("[data-close]"))&&a()},{signal:r}),document.addEventListener("keydown",o=>{o.key==="Escape"&&(o.preventDefault(),a())},{signal:r}),t.addEventListener("cancel",o=>{o.preventDefault(),a()},{signal:r}),document.body.classList.add("is-locked"),t.showModal(),{close:a,signal:r}}const T="your-energy-favorites",I="your-energy-quote";function N(t,e){try{return JSON.parse(localStorage.getItem(t))??e}catch{return e}}function q(t,e){try{return localStorage.setItem(t,JSON.stringify(e)),!0}catch{return!1}}function A(){const t=N(T,[]);return Array.isArray(t)?t:[]}function P(t){return A().some(({_id:e})=>e===t)}function et(t){return P(t._id)?!0:q(T,[...A(),t])}function nt(t){return q(T,A().filter(({_id:e})=>e!==t))}function rt(){return N(I,null)}function at(t){q(I,t)}const ot=5e3,c=document.querySelector("[data-toast]");let F=null;function M(){c.classList.remove("is-visible"),c.hidePopover&&c.matches(":popover-open")&&c.hidePopover()}function d(t,e="success"){clearTimeout(F),M(),c.showPopover&&c.showPopover(),c.textContent=t,c.classList.toggle("is-error",e==="error"),c.classList.add("is-visible"),F=setTimeout(M,ot)}const k=document.querySelector("[data-exercise-modal]"),E=k.querySelector("[data-dialog-content]"),st=document.querySelector("[data-rating-modal]"),h=document.querySelector("[data-rating-form]"),_=document.querySelector("[data-rating-stars]"),it=document.querySelector("[data-rating-value]");let S=!1;function ct(t,e){const n=P(t._id);if(!(n?nt(t._id):et(t))){d("Your browser does not allow saving favorites.","error");return}e.innerHTML=B(!n),document.dispatchEvent(new CustomEvent("favorites:change"))}function H(t){E.innerHTML=X(t,P(t._id));const{close:e,signal:n}=L(k,{onClose:()=>{E.innerHTML=""}});E.addEventListener("click",({target:r})=>{const a=r.closest("[data-favorite]");a&&ct(t,a),r.closest("[data-rate]")&&(e(),lt(t))},{signal:n})}function O(t){it.textContent=y(t),_.querySelectorAll(".star").forEach((e,n)=>{e.classList.toggle("is-filled",n<t)})}function ut({rate:t,email:e}){return t?R(e)?null:"Please enter a valid email.":"Please choose a rating."}function lt(t){h.reset(),O(0);const{close:e,signal:n}=L(st),r=h.querySelector('[type="submit"]');_.addEventListener("change",({target:a})=>O(Number(a.value)),{signal:n}),h.addEventListener("submit",async a=>{a.preventDefault();const o=new FormData(h),i={rate:Number(o.get("rate")),email:o.get("email").trim(),review:o.get("review").trim()},m=ut(i);if(m){d(m,"error");return}r.disabled=!0;try{const f=await J(t._id,i);if(d("Thank you! Your rating has been saved."),n.aborted)return;e(),H({...t,...f})}catch({message:f}){d(f,"error")}finally{r.disabled=!1}},{signal:n})}async function dt(t){if(!S){S=!0;try{H(await z(t))}catch({message:e}){d(e,"error")}finally{S=!1}}}function ft(){_.innerHTML=tt(),document.addEventListener("click",({target:t})=>{const e=t.closest("[data-start]");e&&dt(e.dataset.start)})}function mt(){const t=new Date;return[t.getFullYear(),t.getMonth()+1,t.getDate()].join("-")}async function gt(){const t=mt(),e=rt();if((e==null?void 0:e.date)===t&&e.quote)return e;const{quote:n,author:r}=await j(),a={quote:n,author:r,date:t};return at(a),a}async function pt(){const t=document.querySelector("[data-quote-text]"),e=document.querySelector("[data-quote-author]");try{const{quote:n,author:r}=await gt();t.textContent=n,e.textContent=r}catch{t.textContent="The quote is not available right now."}}function yt(){const t=document.querySelector("[data-subscribe]"),e=t.querySelector('[type="submit"]');t.addEventListener("submit",async n=>{n.preventDefault();const r=t.elements.email.value.trim();if(!R(r)){d("Please enter a valid email.","error"),t.elements.email.focus();return}e.disabled=!0;try{const{message:a}=await G(r);d(a||"Thank you for subscribing!"),t.reset()}catch({message:a}){d(a,"error")}finally{e.disabled=!1}})}const vt=600;function bt(){const t=window.location.pathname.includes("favorites");document.querySelectorAll(".nav-link, .menu-link").forEach(e=>{e.getAttribute("href").includes("favorites")===t&&e.setAttribute("aria-current","page")})}function ht(){const t=document.querySelector("[data-menu]");document.querySelector("[data-menu-open]").addEventListener("click",()=>{const{close:n,signal:r}=L(t);window.matchMedia("(min-width: 768px)").addEventListener("change",n,{signal:r})})}function $t(){const t=document.querySelector("[data-to-top]");window.addEventListener("scroll",()=>{t.hidden=window.scrollY<vt},{passive:!0}),t.addEventListener("click",()=>window.scrollTo({top:0}))}function qt(){bt(),ht(),$t(),yt(),ft(),pt()}export{wt as a,Lt as b,l as c,St as d,Tt as e,qt as f,Et as g,A as h,u as i,nt as r};
//# sourceMappingURL=layout-BQj3z2s7.js.map
