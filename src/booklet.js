const notes = {
 uk: {
  label: 'Вкладка з конверта · 1977', title: 'Голос машини', open: 'Розгорнути буклет',
  story: 'Уяви, що студія Abbey Road сама стала інструментом. У «The Voice» Алан Парсонс пропускає голос крізь вокодер. Це не просто футуристичний ефект: серед звичайних голосів раптом з’являється ще один, і йому наче не треба дихати.',
  cue: 'На що звернути увагу', listen: 'Постав «The Voice» і почуй, як людська фраза переходить у рівний, металевий тембр. А потім переверни платівку: хор у «Total Eclipse» звучить уже майже як сигнал тривоги.',
  artwork: 'Оформлення конверта: задум Еріка Вулфсона, дизайн Hipgnosis.', source: 'Історія та кредити альбому', track: 'Слухати «The Voice»'
 },
 en: {
  label: 'From inside the sleeve · 1977', title: 'The voice of the machine', open: 'Unfold the booklet',
  story: 'Imagine Abbey Road as an instrument in its own right. On “The Voice”, Alan Parsons runs a voice through a vocoder. It is not just a futuristic effect: suddenly there is another voice in the room, and it sounds as if it never has to breathe.',
  cue: 'What to listen for', listen: 'Play “The Voice” and listen for the shift from a human phrase to a level, metallic tone. Then turn the record over: the choir in “Total Eclipse” sounds almost like an alarm.',
  artwork: 'Sleeve concept by Eric Woolfson; design by Hipgnosis.', source: 'Album story and credits', track: 'Listen to “The Voice”'
 }
};

export function bookletMarkup(record, lang) {
 if (record.id !== 773190) return '';
 const note = notes[lang] || notes.en;
 return `<details class="album-booklet" id="album-booklet" aria-labelledby="booklet-title">
  <summary><span class="booklet-kicker">${note.label}</span><strong id="booklet-title">${note.title}</strong><span class="booklet-fold">${note.open}</span></summary>
  <div class="booklet-pages">
   <div><p>${note.story}</p><small>${note.artwork}</small></div>
   <div><h3>${note.cue}</h3><p>${note.listen}</p><div class="booklet-links"><a href="https://www.youtube.com/watch?v=c5KAKo9tN5M" target="_blank" rel="noopener noreferrer">${note.track}</a><a href="https://www.the-alan-parsons-project.com/i-robot" target="_blank" rel="noopener noreferrer">${note.source}</a></div></div>
  </div>
 </details>`;
}
