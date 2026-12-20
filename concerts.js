(() => {
  const dates = document.querySelector('#dates');
  const more = document.querySelector('#more-dates');
  const archive = document.querySelector('#archive ul');
  const events = Array.from(dates.children);
  const localDay = new Intl.DateTimeFormat('sv-SE', {
    timeZone:'Europe/Paris', year:'numeric', month:'2-digit', day:'2-digit'
  });
  let current;
  function refresh() {
    const today = localDay.format(new Date());
    if (today === current) return;
    current = today;
    let count = 0;
    for (const row of events) {
      const tentative = row.dataset.unconfirmed;
      const end = tentative || row.querySelector('time').dateTime;
      if (end < today) {
        if (tentative) row.remove();
        else archive.prepend(row);
      } else {
        (count++ < 5 ? dates : more.querySelector('ul')).append(row);
      }
    }
    more.hidden = count <= 5;
    document.querySelector('#future').hidden = !count;
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, 60000);
})();
