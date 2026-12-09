(() => {
  const FLUX_ROOT = 'games/Flux/games/';
  const FLUX_ASSETS = 'games/Flux/assets/';
  const FAVORITES_KEY = 'snooze-favorites-v1';
  const RECENT_KEY = 'snooze-recent-v1';
  const fluxGames = [
    ['5-Nights-At-Epsteins','5 Nights at Epstein’s','5-nights-at-epsteins.png'],['8-Ball-Classic','8 Ball Classic','8-ball-classic.png'],['Angry-Birds','Angry Birds','angry-birds.png'],['Basket-Random','Basket Random','basket-random.png'],['Block-Blast','Block Blast','block-blast.png'],['Bowmasters','Bowmasters','bowmasters.png'],['Candy-Crush','Candy Crush','candy-crush.png'],['Capybara-Clicker','Capybara Clicker','capybara-clicker.png'],['Clash-of-Vikings','Clash of Vikings','clash-of-vikings.png'],['Cleanup.io','Cleanup.io','cleanup-io.png'],['Cookie-Clicker','Cookie Clicker','Cookie-Clicker.png'],['Crazy-Cars','Crazy Cars','crazy-cars.png'],['Crazy-Motorcycle','Crazy Motorcycle','crazy-motorcycle.png'],['Crossy-Road','Crossy Road','crossy-road.png'],['Drift-Boss','Drift Boss','drift-boss.png'],['Drive-Mad','Drive Mad','Drive-Mad.png'],['Ducklings.io','Ducklings.io','ducklings-io.png'],['EggyCar','Eggy Car','eggy-car.png'],['Elastic-Man','Elastic Man','elastic-man.png'],['Fruit-Ninja','Fruit Ninja','fruit-ninja.png'],['Geometry-Dash-Lite','Geometry Dash Lite','Geometry-Dash-Lite.png'],['Guess-Their-Answer','Guess Their Answer','guess-their-answer.png'],['Hill-Climb-Racing-Lite','Hill Climb Racing Lite','hill-climb-racing-lite.png'],['Hole.io','Hole.io','hole-io.png'],['Jetpack-Joyride','Jetpack Joyride','jetpack-joyride.png'],['Monkey-Mart','Monkey Mart','Monkey-Mart.png'],['Monster-Tracks','Monster Tracks','monster-tracks.png'],['Moto-X3M','Moto X3M','moto-x3m.png'],['Paper-io','Paper.io','Paper-io.png'],['Polytrack','Polytrack','polytrack.png'],['slowroads','Slow Roads','slowroads.png'],['Space-Waves','Space Waves','space-waves.png'],['Stacktris','Stacktris','stacktris.png'],['State.io','State.io','state-io.png'],['Stickman-Hook','Stickman Hook','Stickman-Hook.png'],['Subway-Surfers-Houston','Subway Surfers: Houston','subway-surfers-houston.png'],['Subway-Surfers-Mexico','Subway Surfers: Mexico','subway-surfers-mexico.png'],['Table-Tennis-World-Tour','Table Tennis World Tour','table-tennis-world-tour.png']
  ].map(([folder,title,image]) => ({folder,title,image,source:'Flux',key:`flux:${folder}`,path:`${FLUX_ROOT}${folder}/index.html`,thumb:`${FLUX_ASSETS}${image}`}));
  const offlineGames = (window.SNOOZE_OFFLINE_GAMES || []).map(game => ({...game,source:'Offline',key:`offline:${game.file}`,path:`games/Offline-HTML-Games-Pack/offline/${encodeURIComponent(game.file)}`,thumb:`games/Offline-HTML-Games-Pack/thumbnails/${encodeURIComponent(game.file)}.svg`}));
  const games = [...fluxGames, ...offlineGames];
  const grid = document.querySelector('#game-grid'), search = document.querySelector('#game-search'), count = document.querySelector('#game-count');
  const total = document.querySelector('#total-count'), gameFrame = document.querySelector('#game-frame'), gameStage = document.querySelector('#game-stage');
  const playView = document.querySelector('#play-view'), libraryView = document.querySelector('#library-view'), playTitle = document.querySelector('#play-title'), playPath = document.querySelector('#play-path');
  const modal = document.querySelector('#support-modal');
  let activeGame = null;
  let activeFilter = 'all';
  const readList = key => { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; } };
  const writeList = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
  let favorites = new Set(readList(FAVORITES_KEY));
  let recent = readList(RECENT_KEY);
  const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
  const isFavorite = game => favorites.has(game.key);
  function orderedRecent() { return recent.map(key => games.find(game => game.key === key)).filter(Boolean); }
  function visibleGames(filter='') {
    const query = filter.trim().toLowerCase();
    let list = activeFilter === 'favorites' ? games.filter(isFavorite) : activeFilter === 'recent' ? orderedRecent() : activeFilter === 'all' ? games : games.filter(game => game.source === activeFilter);
    return list.filter(game => game.title.toLowerCase().includes(query));
  }
  function render(filter='') {
    const visible = visibleGames(filter);
    count.textContent = `${visible.length} ${visible.length === 1 ? 'game' : 'games'}`;
    if (!visible.length) { grid.innerHTML = `<div class="empty-library"><strong>${activeFilter === 'favorites' ? 'No favourites yet' : activeFilter === 'recent' ? 'Nothing played yet' : 'No games found'}</strong><span>${activeFilter === 'favorites' ? 'Tap the star on a game card to save it here.' : activeFilter === 'recent' ? 'Open a game and it will appear here.' : 'Try another search.'}</span></div>`; return; }
    grid.innerHTML = visible.map((game,index) => `<button class="game-card" data-id="${games.indexOf(game)}" style="--delay:${Math.min(index,12)*24}ms"><span class="game-art"><img src="${game.thumb}" alt="${esc(game.title)}" loading="lazy"><span class="play-overlay">Play</span></span><span class="game-meta"><strong>${esc(game.title)}</strong><small>${game.source}</small></span><span class="card-arrow" aria-hidden="true">↗</span><span class="favorite-toggle ${isFavorite(game) ? 'is-favorite' : ''}" data-favorite="${game.key}" role="button" tabindex="0" aria-label="${isFavorite(game) ? 'Remove from favourites' : 'Add to favourites'}">★</span></button>`).join('');
    grid.querySelectorAll('.game-card').forEach(card => {
      card.addEventListener('click', event => { if (event.target.closest('.favorite-toggle')) return; openGame(Number(card.dataset.id)); });
    });
    grid.querySelectorAll('.favorite-toggle').forEach(star => {
      const toggle = event => { event.preventDefault(); event.stopPropagation(); toggleFavorite(star.dataset.favorite); };
      star.addEventListener('click', toggle); star.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') toggle(event); });
    });
  }
  function toggleFavorite(key) { if (favorites.has(key)) favorites.delete(key); else favorites.add(key); writeList(FAVORITES_KEY, [...favorites]); render(search.value); }
  function openGame(id) {
    activeGame = games[id]; if (!activeGame) return;
    recent = [activeGame.key, ...recent.filter(key => key !== activeGame.key)].slice(0, 18); writeList(RECENT_KEY, recent);
    playTitle.textContent = activeGame.title; playPath.textContent = activeGame.path; gameFrame.src = activeGame.path; libraryView.hidden = true; playView.hidden = false; window.scrollTo({top:0,behavior:'smooth'});
  }
  function closeGame(){gameFrame.src='about:blank';playView.hidden=true;libraryView.hidden=false;}
  async function fullscreen(){if(document.fullscreenElement||document.webkitFullscreenElement){if(document.exitFullscreen) await document.exitFullscreen(); else if(document.webkitExitFullscreen) document.webkitExitFullscreen();return;} if(gameStage.requestFullscreen) await gameStage.requestFullscreen(); else if(gameStage.webkitRequestFullscreen) gameStage.webkitRequestFullscreen(); else if(gameFrame.requestFullscreen) await gameFrame.requestFullscreen(); else if(gameFrame.webkitRequestFullscreen) gameFrame.webkitRequestFullscreen();}
  function setFilter(filter) { activeFilter=filter; document.querySelectorAll('[data-library-filter]').forEach(button => button.classList.toggle('active', button.dataset.libraryFilter === filter)); render(search.value); }
  document.querySelectorAll('[data-library-filter]').forEach(button => button.addEventListener('click', () => setFilter(button.dataset.libraryFilter)));
  search.addEventListener('input',event=>render(event.target.value));
  document.querySelector('[data-close-game]').addEventListener('click',closeGame); document.querySelector('#play-current').addEventListener('click',()=>activeGame&&(gameFrame.src=activeGame.path)); document.querySelector('#fullscreen-game').addEventListener('click',fullscreen);
  const syncFullscreen=()=>{document.querySelector('#fullscreen-game').textContent=(document.fullscreenElement||document.webkitFullscreenElement)?'Exit fullscreen':'Fullscreen';}; document.addEventListener('fullscreenchange',syncFullscreen); document.addEventListener('webkitfullscreenchange',syncFullscreen);
  document.querySelector('#random-game').addEventListener('click',()=>{const pool=visibleGames(search.value); if(pool.length) openGame(games.indexOf(pool[Math.floor(Math.random()*pool.length)]));});
  document.querySelectorAll('[data-kill]').forEach(button=>button.addEventListener('click',()=>{gameFrame.src='about:blank';window.location.replace('index.html');}));
  document.querySelector('#support-open').addEventListener('click',()=>{modal.hidden=false;document.querySelector('#support-close').focus();}); document.querySelector('#support-close').addEventListener('click',()=>modal.hidden=true); modal.addEventListener('click',event=>{if(event.target===modal)modal.hidden=true;}); document.addEventListener('keydown',event=>{if(event.key==='Escape')modal.hidden=true;});
  document.querySelector('#year').textContent=new Date().getFullYear(); total.textContent=games.length; render();
})();
