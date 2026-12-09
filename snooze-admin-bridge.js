(() => {
  const USER = 'admin';
  const PASS = 'admin';
  let connecting = false;

  const values = () => {
    const inputs = [...document.querySelectorAll('input')];
    const password = inputs.find(input => input.type === 'password');
    const user = inputs.find(input => input !== password && ['text', 'email'].includes(input.type)) || inputs.find(input => input !== password);
    return { user: user?.value?.trim() || '', pass: password?.value || '' };
  };

  const matches = () => {
    const { user, pass } = values();
    return user === USER && pass === PASS;
  };

  function showConnecting() {
    if (connecting) return;
    connecting = true;
    const overlay = document.createElement('div');
    overlay.id = 'snooze-connect-overlay';
    overlay.innerHTML = `
      <div class="snooze-portal-card">
        <div class="portal-topline"><span class="portal-live"></span>SNOOZE PORTAL <code>LOCAL HANDOFF</code></div>
        <div class="portal-window">
          <div class="portal-grid"></div>
          <div class="portal-ring ring-outer"></div>
          <div class="portal-ring ring-middle"></div>
          <div class="portal-ring ring-inner"></div>
          <div class="portal-orbit orbit-one"><i></i></div>
          <div class="portal-orbit orbit-two"><i></i></div>
          <div class="portal-core"><span></span><img src="Snooze Icons/Snooze Accent Colours.png" alt="Snooze"></div>
          <b class="portal-particle particle-one"></b><b class="portal-particle particle-two"></b><b class="portal-particle particle-three"></b><b class="portal-particle particle-four"></b><b class="portal-particle particle-five"></b>
        </div>
        <h1>Connecting to Snooze</h1>
        <p class="portal-status" id="snooze-portal-status">Opening portal<span class="portal-dots">...</span></p>
        <div class="portal-progress"><i></i></div>
      </div>`;
    document.body.appendChild(overlay);

    const style = document.createElement('style');
    style.textContent = `
      #snooze-connect-overlay{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:#fff;color:#16161b;font-family:Inter,ui-sans-serif,system-ui,-apple-system,sans-serif;animation:portal-fade .3s ease-out}
      .snooze-portal-card{width:min(560px,calc(100vw - 40px));padding:24px 27px 26px;border:1px solid #dedee5;border-radius:12px;background:#fff;text-align:center;box-shadow:0 14px 40px rgba(30,20,50,.1);animation:portal-card-in .55s cubic-bezier(.22,1,.36,1)}
      .portal-topline{display:flex;align-items:center;gap:8px;color:#7547d7;font-size:10px;font-weight:700;letter-spacing:1.7px}.portal-topline code{margin-left:auto;color:#8c8995;font:10px ui-monospace,monospace;letter-spacing:0}.portal-live{width:6px;height:6px;border-radius:50%;background:#28a568;box-shadow:0 0 0 3px #e1f5e9;animation:portal-live 1s ease-in-out infinite}
      .portal-window{position:relative;height:232px;margin:11px -4px 14px;overflow:hidden;border-bottom:1px solid #dedee5;background:#fcfcfd}.portal-grid{position:absolute;inset:0;background:#fcfcfd;border:1px solid #f0edf7;opacity:.45;transform:perspective(250px) rotateX(55deg) scale(1.7) translateY(56px);animation:portal-grid 2.6s linear infinite}
      .portal-ring{position:absolute;left:50%;top:50%;border:1px solid #c8b8ef;border-radius:50%;transform:translate(-50%,-50%)}.ring-outer{width:188px;height:188px;animation:portal-spin 7s linear infinite}.ring-middle{width:143px;height:143px;border-style:dashed;border-color:#9c6cff;animation:portal-spin-reverse 4.8s linear infinite}.ring-inner{width:105px;height:105px;border-color:#ede7ff;animation:portal-breathe 1.8s ease-in-out infinite}.portal-orbit{position:absolute;left:50%;top:50%;width:210px;height:70px;border:1px solid #ede7ff;border-radius:50%;transform:translate(-50%,-50%) rotate(32deg);animation:portal-orbit-one 3.2s linear infinite}.orbit-two{width:190px;height:56px;transform:translate(-50%,-50%) rotate(-48deg);animation:portal-orbit-two 4.2s linear infinite;border-color:#c8b8ef}.portal-orbit i{position:absolute;right:-4px;top:50%;width:7px;height:7px;margin-top:-4px;border-radius:50%;background:#7547d7;box-shadow:0 0 0 4px #ede7ff}.portal-core{position:absolute;left:50%;top:50%;display:grid;place-items:center;width:72px;height:72px;transform:translate(-50%,-50%);border:1px solid #7547d7;border-radius:50%;background:#fff;box-shadow:0 0 0 7px #f4f0ff,0 0 0 8px #c8b8ef;animation:portal-core 1.8s ease-in-out infinite}.portal-core img{position:relative;z-index:1;width:44px;height:51px;object-fit:contain}.portal-core span{position:absolute;width:17px;height:17px;border-radius:50%;background:#ede7ff;animation:portal-flash 1.2s ease-in-out infinite}
      .portal-particle{position:absolute;width:5px;height:5px;border-radius:50%;background:#7547d7;animation:portal-particle 2.6s ease-in-out infinite}.particle-one{left:21%;top:38%;animation-delay:.1s}.particle-two{left:76%;top:30%;animation-delay:.45s}.particle-three{left:26%;top:72%;animation-delay:.8s}.particle-four{left:80%;top:69%;animation-delay:1.15s}.particle-five{left:67%;top:16%;animation-delay:1.5s}
      .snooze-portal-card h1{margin:0;font-size:24px;font-weight:600}.portal-status{margin:8px 0 14px;color:#71717c;font-size:13px}.portal-dots{display:inline-block;width:21px;overflow:hidden;text-align:left;animation:portal-dots 1.1s steps(4,end) infinite}.portal-progress{height:3px;overflow:hidden;border-radius:4px;background:#ede7ff}.portal-progress i{display:block;width:28%;height:100%;border-radius:4px;background:#7547d7;animation:portal-progress 3.05s cubic-bezier(.4,0,.2,1) forwards}
      @keyframes portal-fade{from{opacity:0}to{opacity:1}}@keyframes portal-card-in{from{opacity:0;transform:translateY(13px) scale(.98)}to{opacity:1;transform:none}}@keyframes portal-live{0%,100%{opacity:.35}50%{opacity:1}}@keyframes portal-grid{to{transform:perspective(250px) rotateX(55deg) scale(1.7) translateY(84px)}}@keyframes portal-spin{to{transform:translate(-50%,-50%) rotate(360deg)}}@keyframes portal-spin-reverse{to{transform:translate(-50%,-50%) rotate(-360deg)}}@keyframes portal-breathe{0%,100%{transform:translate(-50%,-50%) scale(.88);opacity:.55}50%{transform:translate(-50%,-50%) scale(1.08);opacity:1}}@keyframes portal-orbit-one{to{transform:translate(-50%,-50%) rotate(392deg)}}@keyframes portal-orbit-two{to{transform:translate(-50%,-50%) rotate(-408deg)}}@keyframes portal-core{0%,100%{transform:translate(-50%,-50%) scale(.92)}50%{transform:translate(-50%,-50%) scale(1.08)}}@keyframes portal-flash{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:.9;transform:scale(1.25)}}@keyframes portal-particle{0%,100%{opacity:.15;transform:translate(0,0) scale(.7)}45%{opacity:1}75%{opacity:.5;transform:translate(11px,-14px) scale(1.2)}}@keyframes portal-progress{from{transform:translateX(-120%)}to{transform:translateX(390%)}}@keyframes portal-dots{0%{width:0}100%{width:21px}}
    `;
    document.head.appendChild(style);
    const status = document.querySelector('#snooze-portal-status');
    window.setTimeout(() => { if (status) status.innerHTML = 'Routing local session<span class="portal-dots">...</span>'; }, 900);
    window.setTimeout(() => { if (status) status.innerHTML = 'Portal aligned<span class="portal-dots">...</span>'; }, 2050);
    window.setTimeout(() => window.location.assign('snooze.html'), 3100);
  }

  function maybeUnlock(event) {
    if (!matches()) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();
    showConnecting();
  }

  document.addEventListener('submit', maybeUnlock, true);
  document.addEventListener('click', event => {
    const button = event.target.closest?.('button, input[type="submit"]');
    if (button && matches()) maybeUnlock(event);
  }, true);
})();
