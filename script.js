function toggleMenu(){const n=document.getElementById('nav');n.style.display=n.style.display==='flex'?'none':'flex';}
function trackShipment(){
  const number=document.getElementById('trackingNumber').value.trim();
  const msg=document.getElementById('trackMessage');
  if(!number){msg.textContent='Please enter your tracking number.';return;}
  msg.textContent='Tracking request received for '+number+'. Connect this form to your courier database/API to show live status.';
}
