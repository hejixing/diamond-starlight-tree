// 星光情书 · 右侧逐字点亮动态效果（配色跟随当前主题 CSS 变量）

const LINES = [
  '亲爱的小宝贝：',
  '星光落满圣诞，美好如约而至，我的岁岁年年，都想有你！',
  '圣诞节快乐！',
  '--爱你的兴',
];

const CHAR_DELAY = 130;   // 每个字点亮间隔
const LINE_DELAY = 420;   // 换行停顿
const START_DELAY = 2600; // 页面载入后延时开写，让开场动画先飞一会儿

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const box = document.getElementById('loveLetter');
const textEl = document.getElementById('letterText');

if (box && textEl) {
  const lineEls = LINES.map((line, i) => {
    const div = document.createElement('div');
    div.className = 'letter-line' + (i === 0 ? ' letter-hello' : i === 2 ? ' letter-wish' : i === LINES.length - 1 ? ' letter-sign' : '');
    const spans = [...line].map((ch) => {
      const s = document.createElement('span');
      s.className = 'letter-char';
      s.textContent = ch;
      div.appendChild(s);
      return s;
    });
    textEl.appendChild(div);
    return spans;
  });

  let typing = false;

  async function play() {
    if (typing) return;
    typing = true;
    lineEls.forEach((spans) => spans.forEach((s) => s.classList.remove('on')));
    await sleep(320);
    for (const spans of lineEls) {
      for (const s of spans) {
        s.classList.add('on');
        await sleep(CHAR_DELAY);
      }
      await sleep(LINE_DELAY);
    }
    typing = false;
  }

  box.addEventListener('click', () => { if (!typing) play(); });
  setTimeout(play, START_DELAY);
}
