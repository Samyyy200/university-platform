(function(){
  try {
    const raw = localStorage.getItem('university_portal_admin_v1');
    if (raw) window.PORTAL_ADMIN_DB = JSON.parse(raw);
  } catch (error) {
    console.warn('Could not read saved university portal content.', error);
  }
  window.addEventListener('storage', function(event){
    if (event.key === 'university_portal_admin_v1') window.location.reload();
  });
})();
