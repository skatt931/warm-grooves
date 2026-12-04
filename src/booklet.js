const notes = {
 uk: {
  label: 'Вкладка з конверта · 1977', title: 'Голос машини', open: 'Розгорнути буклет',
  look: '01 / Роздивись конверт',
  coverStory: 'Спочатку на обкладинці бачиш людей на ескалаторах аеропорту Шарль-де-Голль. Потім помічаєш голову машини, що накладається на цю буденну сцену. Задум Еріка Вулфсона й дизайн Hipgnosis працюють саме на цьому контрасті: майбутнє вже тут, але не всі його помітили.',
  studio: '02 / Зазирни за лаштунки',
  aside: 'Спочатку задум відштовхувався від книжки Азімова, але права на неї вже були продані. Замість прямої адаптації вийшла ширша історія про людей і машини. І не всі її зерна були фантастичними: за спогадом Парсонса, Пол Маккартні відповів йому «Some other time, Alan», коли той попросив прочитати рядок для попереднього альбому. Вулфсон почув у цій фразі майбутню пісню.',
  story: 'Уяви, що студія Abbey Road сама стала інструментом. У «The Voice» Алан Парсонс пропускає голос крізь вокодер. Це не просто футуристичний ефект: серед звичайних голосів раптом з’являється ще один, і йому наче не треба дихати.',
  cue: '03 / Постав голку', listen: 'Постав «The Voice» і почуй, як людська фраза переходить у рівний, металевий тембр. Далі на тій самій стороні хор у «Total Eclipse» звучить уже майже як сигнал тривоги.',
  artwork: 'Оформлення конверта: задум Еріка Вулфсона, дизайн Hipgnosis.', source: 'Історія та кредити альбому', track: 'Слухати «The Voice»'
 },
 en: {
  label: 'From inside the sleeve · 1977', title: 'The voice of the machine', open: 'Unfold the booklet',
  look: '01 / Look at the sleeve',
  coverStory: 'First you see people on the escalators at Paris Charles de Gaulle Airport. Then you spot the head of a machine superimposed on the ordinary scene. Eric Woolfson’s concept and Hipgnosis’s design work because of that contrast: the future is already here, but not everybody has noticed.',
  studio: '02 / Go behind the sessions',
  aside: 'The starting point was Asimov’s book, but its rights had already been sold. What began as an adaptation became a wider story about humans and machines. Not every idea was science fiction. Parsons recalls asking Paul McCartney to read a line for their previous album. McCartney’s reply, “Some other time, Alan”, gave Woolfson the idea for a song.',
  story: 'Imagine Abbey Road as an instrument in its own right. On “The Voice”, Alan Parsons runs a voice through a vocoder. It is not just a futuristic effect: suddenly there is another voice in the room, and it sounds as if it never has to breathe.',
  cue: '03 / Drop the needle', listen: 'Play “The Voice” and listen for the shift from a human phrase to a level, metallic tone. Later on the same side, the choir in “Total Eclipse” sounds almost like an alarm.',
  artwork: 'Sleeve concept by Eric Woolfson; design by Hipgnosis.', source: 'Album story and credits', track: 'Listen to “The Voice”'
 }
};

export function bookletMarkup(record, lang, coverMarkup = "") {
 if (record.id !== 773190) return '';
 const note = notes[lang] || notes.en;
 return `<details class="album-booklet" id="album-booklet" aria-labelledby="booklet-title">
  <summary><span class="booklet-kicker">${note.label}</span><strong id="booklet-title">${note.title}</strong><span class="booklet-fold">${note.open}</span></summary>
  <div class="booklet-pages">
   <div class="booklet-cover-page"><h3>${note.look}</h3>
    ${coverMarkup ? `<figure>${coverMarkup}<figcaption>${note.artwork}</figcaption></figure>` : `<small>${note.artwork}</small>`}
    <p>${note.coverStory}</p>
   </div>
   <div><h3>${note.studio}</h3><p>${note.aside}</p><p>${note.story}</p></div>
   <div><h3>${note.cue}</h3><p>${note.listen}</p><div class="booklet-links"><a href="https://www.youtube.com/watch?v=c5KAKo9tN5M" target="_blank" rel="noopener noreferrer">${note.track}</a><a href="https://www.the-alan-parsons-project.com/i-robot" target="_blank" rel="noopener noreferrer">${note.source}</a></div></div>
  </div>
 </details>`;
}
