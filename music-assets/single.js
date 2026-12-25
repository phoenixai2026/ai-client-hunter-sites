const song = window.releases[document.body.dataset.song];
const links = document.querySelector('section');
const statusLine = document.querySelector('small');
const melbourne = new Intl.DateTimeFormat('sv-SE',{timeZone:'Australia/Melbourne',year:'numeric',month:'2-digit',day:'2-digit'});
let previous;
function draw(){
  const today = melbourne.format(new Date());
  if(previous === today) return;
  previous=today;
  const released = today >= song.date;
  const date = new Date(song.date+'T00:00:00Z').toLocaleDateString('en-AU',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'});
  statusLine.textContent = released ? 'Out now' : 'Coming '+date;
  links.replaceChildren();
  function add(id,label,action,url){
    const a=document.createElement('a');
    a.href=url;
    a.append(document.querySelector('#'+id).content.cloneNode(true),label);
    const cue=document.createElement('span');
    cue.textContent=action;
    a.append(cue);
    links.append(a);
  }
  if(!released){
    if(song.presave) add('spotify','Spotify','Pre-save',song.presave);
    add('youtube','YouTube','Follow','https://www.youtube.com/@LorosaeLegends');
    return;
  }
  const term=encodeURIComponent('Lorosae Legends '+song.title);
  add('youtube','YouTube',song.youtube?'Watch now':'Search',song.youtube||'https://www.youtube.com/results?search_query='+term);
  add('spotify','Spotify',song.spotify?'Listen now':'Search',song.spotify||'https://open.spotify.com/search/'+term);
  add('apple','Apple Music',song.apple?'Listen now':'Search',song.apple||'https://music.apple.com/search?term='+term);
}
draw();
setInterval(draw,15000);
window.addEventListener('pageshow',draw);
document.addEventListener('visibilitychange',draw);
