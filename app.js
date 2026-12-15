(function(){
var f=document.getElementById('rf');if(!f)return;
f.addEventListener('submit',function(e){
 e.preventDefault();
 var d=new FormData(f),g=function(k){return (d.get(k)||'').toString().trim()};
 var lines=['Estimate request from the website:','Name: '+g('name'),'Phone: '+g('phone'),'Vehicle: '+g('vehicle'),'What happened: '+g('notes'),'Insurance claim: '+g('ins')];
 if(g('when'))lines.push('Best time: '+g('when'));
 var href='sms:+12706995776?&body='+encodeURIComponent(lines.join('\n'));
 document.getElementById('smsfallback').href=href;
 document.getElementById('ok').hidden=false;
 window.location.href=href;
});
})();