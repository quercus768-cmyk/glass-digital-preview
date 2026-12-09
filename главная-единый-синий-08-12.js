const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#mobile-menu');
document.querySelectorAll('.directions a').forEach(link => {
  if (location.pathname === link.pathname) link.setAttribute('aria-current', 'page');
});
function closeMenu(restoreFocus = false) {
  menu.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
  if (restoreFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  if (!menu.hidden) { closeMenu(); return; }
  menu.hidden = false;
  menuButton.setAttribute('aria-expanded', 'true');
  document.body.classList.add('menu-open');
  menu.querySelector('a').focus();
});
menu.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => {
  if (menu.hidden) return;
  if (event.key === 'Escape') { closeMenu(true); return; }
  if (event.key === 'Tab') {
    const focusable = [menuButton, ...menu.querySelectorAll('a[href]')];
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});
window.matchMedia('(min-width: 1201px)').addEventListener('change', event => { if (event.matches && !menu.hidden) closeMenu(); });
const tasks = document.querySelectorAll('.task-choice');
const answer = document.querySelector('#task-answer');
const answerTitle = document.querySelector('#task-answer-title');
const answerText = document.querySelector('#task-answer-text');
const taskIllustration = document.querySelector('#task-illustration');
const taskChoices = document.querySelector('.task-choices');
const taskLayout = document.querySelector('.tasks-layout');
const mobileTasks = window.matchMedia('(max-width: 760px)');
function showTask(button) {
  tasks.forEach(item => { item.setAttribute('aria-expanded', String(item === button)); });
  answerTitle.textContent = button.dataset.title;
  answerText.textContent = button.dataset.answer;
  const taskIndex = Array.from(tasks).indexOf(button);
  taskIllustration.src = taskIndex === 0 ? 'assets/tasks/устройства-образец.svg' : `assets/tasks/task-${taskIndex + 1}.svg`;
  if (mobileTasks.matches) button.after(answer);
  else taskChoices.after(answer);
}
tasks.forEach(button => button.addEventListener('click', () => showTask(button)));
mobileTasks.addEventListener('change', () => showTask(document.querySelector('.task-choice[aria-expanded="true"]')));
showTask(tasks[0]);
