/* ---------- the demo of the opening only (window.INTRODEMO): the scene, then the tutorial as a new player gets it ---------- */
if (window.INTRODEMO) {
  const bar = document.createElement('div');
  bar.id = 'thronebar';
  bar.innerHTML = '<span>Demo of the opening</span><button type="button">Watch again</button>';
  const show = () => {
    if (intro) return;
    if (modal) closeModal();
    newRun('knight', 'tutorial');
    META.tut = 0;
    modal = null;
    $('#modal').hidden = true;
    renderUI();
    tutDraw(true);
    introShow();
  };
  bar.querySelector('button').addEventListener('click', e => {
    e.target.blur();
    show();
  });
  document.body.append(bar);
  liveReady.then(() => setTimeout(show, 100));
}
