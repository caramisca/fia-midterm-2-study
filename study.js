const topics = [
  ['Agenți', [
    ['Ce înseamnă că un agent este rațional?', 'Alege acțiunea cu performanță așteptată maximă, date istoricul percepțiilor, cunoștințele și acțiunile disponibile.'],
    ['Ce reprezintă PEAS?', 'Performance measure, Environment, Actuators, Sensors. La Minesweeper: câștig fără mină, tabla, click/marcaj, indicii dezvăluite.'],
    ['De ce Minesweeper este parțial observabil și secvențial?', 'Minele din celulele ascunse nu se văd. Un click dezvăluie informație care schimbă mutările viitoare.'],
    ['Cum diferă un agent reflex de unul bazat pe scop sau utilitate?', 'Reflexul aplică reguli la percepție. Cel bazat pe scop planifică pentru o stare dorită. Utilitatea permite și comparații între rezultate.'],
  ]],
  ['Goal trees', [
    ['Când reușește un nod AND? Dar OR?', 'AND cere ca toate subscopurile să reușească. OR cere ca minimum o alternativă să reușească.'],
    ['Cum modelezi G dacă se poate obține din A și B împreună sau doar din C?', 'G = OR(AND(A,B), C). În reguli, A ∧ B → G și C → G.'],
    ['Care sunt cele cinci componente ale unei probleme de căutare?', 'Stare inițială, acțiuni posibile, tranziții, test de scop și costul drumului.'],
    ['Ce este o stare și ce conține în plus un nod de căutare?', 'Starea descrie situația. Un nod de căutare poate memora părintele, acțiunea, adâncimea și costul pentru un anumit drum la acea stare.'],
  ]],
  ['Sisteme expert', [
    ['Din ce pornește forward chaining?', 'Din faptele cunoscute. Aplică regulile cu premise satisfăcute până când obții scopul sau nu mai apar fapte noi.'],
    ['Din ce pornește backward chaining?', 'Din scop. Caută regulile care au scopul drept concluzie, apoi demonstrează premisele lor ca subscopuri.'],
    ['Ai A, B și regulile A ∧ B → C, C → D. Care este trasarea forward?', 'A și B permit C. C permite D. În backward pentru D verifici C, apoi A și B.'],
    ['Dacă backward chaining nu poate demonstra un fapt, e automat fals?', 'Într-un model cu informații incomplete rămâne necunoscut. Aplici regula de lume închisă doar dacă enunțul o presupune.'],
  ]],
  ['Search', [
    ['Ce priorități folosesc UCS, Greedy și A*?', 'UCS minimizează g (costul acumulat), Greedy minimizează h (estimarea rămasă), A* minimizează g+h.'],
    ['Cum funcționează BFS, DFS și IDS?', 'BFS extrage FIFO și găsește un drum cu număr minim de muchii. DFS extrage LIFO. IDS repetă DFS cu limite de adâncime 0,1,2,…'],
    ['Când testezi scopul la UCS și A*? Ce faci dacă găsești un g mai mic?', 'Testezi când scoți nodul din frontieră. Cu un drum mai ieftin actualizezi g și părintele. Redeschizi dacă varianta algoritmului o cere.'],
    ['Diferența dintre h admisibilă și consistentă?', 'Admisibilă: h(n)≤h*(n). Consistentă: h(n)≤c(n,m)+h(m) pe fiecare arc și h(scop)=0. A* graph search cu noduri închise definitiv folosește consistența.'],
  ]],
  ['Minimax și alpha–beta', [
    ['Cine ia min și cine ia max?', 'MAX maximizează scorul, MIN îl minimizează. Calculezi din frunze spre rădăcină, cu utilități din perspectiva lui MAX.'],
    ['Cum actualizezi α și β? Când tai?', 'La MAX: α←max(α,valoare). La MIN: β←min(β,valoare). Tai restul fraților când α≥β.'],
    ['MAX are MIN(3,5) și MIN(2,9), stânga spre dreapta. Ce se taie?', 'Primul MIN dă 3 și α devine 3. La al doilea, după 2 avem β=2≤α. Tai 9 și alegi primul copil cu valoarea 3.'],
    ['Ce schimbă ordinea frunzelor pentru alpha–beta?', 'Schimbă câte noduri sunt evaluate și unde se taie. Valoarea minimax de la rădăcină rămâne aceeași.'],
  ]],
  ['CSP și Minesweeper', [
    ['Care sunt componentele unui CSP?', 'Variabile X, domeniile lor D și constrângerile C. O soluție atribuie tuturor variabilelor valori care satisfac C.'],
    ['Ce face REVISE(X,Y) în AC-3?', 'Șterge din D(X) valorile fără partener valid în D(Y). Dacă D(X) se schimbă, reconsideri arcele relevante spre X. Un domeniu gol înseamnă conflict.'],
    ['Ai A+B=1 și A+B+C=1, cu 0=sigur. Ce deduci?', 'Scazi ecuațiile și obții C=0. A și B rămân fiecare nedeterminate, iar exact una este mină.'],
    ['Ce înseamnă MRV și ce faci când propagarea se blochează?', 'MRV selectează variabila neatribuită cu cel mai mic domeniu. Încerci o valoare, propagi și revii dacă apare conflict.'],
  ]],
  ['ML și one-shot', [
    ['Cum diferă învățarea supervizată, nesupervizată și prin recompensă?', 'Supervizată: folosești etichete. Nesupervizată: cauți structură fără etichete. Prin recompensă: înveți să alegi acțiuni prin interacțiune.'],
    ['Cum începe modelul simbolic one-shot? Ce faci cu un pozitiv nou?', 'Primul pozitiv inițializează un model cu părți și relații. Un pozitiv cu variații poate generaliza modelul.'],
    ['Ce este un near miss? Când alegi require-link sau forbid-link?', 'Un negativ foarte asemănător cu un pozitiv. Require-link când relația necesară lipsește; forbid-link când apare o relație nedorită.'],
    ['Ce fac climb-tree, extend-set, close-interval și drop-link?', 'Generalizează prin categorie mai largă, extinderea unei mulțimi, lărgirea unui interval sau eliminarea unei condiții, în această ordine.'],
  ]],
  ['Identification trees', [
    ['Care este formula entropiei? Ce valori au 4+/0− și 2+/2−?', 'H=−Σpᵢ log₂pᵢ, cu 0 log₂0=0. Entropiile sunt 0 și 1 bit.'],
    ['Ce înseamnă disorder pentru un test?', 'Media entropiilor ramurilor cu ponderile nᵥ/n. Alegi testul cu disorder minim și repeți în ramurile mixte.'],
    ['Ramurile au 2 exemple pure și 6 exemple la 50/50. Cât e disorder?', 'D=(2/8)·0+(6/8)·1=0,75. Pentru un părinte cu 5+/3−, gain≈0,954−0,75=0,204 biți.'],
    ['Cum sunt legate information gain și disorder?', 'Gain=H(părinte)−disorder. Pentru același părinte, disorder mai mic înseamnă gain mai mare.'],
  ]],
  ['Clasificare și ensemble', [
    ['Ieșirea liniară și logistică pentru z=0? Clasa la prag ≥0,5?', 'Liniară: 0. Logistică: sigmoid(0)=0,5. Cu convenția ≥0,5, clasa este 1.'],
    ['Diferența dintre Random Forest și boosting?', 'Random Forest agregă arbori din eșantioane resamplate și subseturi aleatorii de atribute. Boosting adaugă modele secvențial pentru a reduce eroarea ansamblului.'],
    ['Ce măsoară precision, recall și macro-F1?', 'Precision=TP/(TP+FP), recall=TP/(TP+FN). F1 este media armonică a lor. Macro-F1 este media F1 calculate separat pentru fiecare clasă.'],
    ['Ce prezici în Lab 3 și cum verifici performanța pe specii noi?', 'Prezici familia ciupercii. Grupezi exemplarele după specie la split și înveți transformările pe setul de antrenare din fiecare fold.'],
  ]],
  ['Rețele neuronale', [
    ['Ce calculează un neuron la forward?', 'z=w·x+b, apoi a=φ(z). Într-un model antrenat, predicția este comparată cu ținta pentru a calcula loss.'],
    ['Care este pasul de gradient descent?', 'w←w−η·∂L/∂w. Backprop obține derivatele prin regula lanțului.'],
    ['Pentru ReLU, cât sunt a și derivata dacă z=−2? Dar z=3?', 'z=−2: a=0, derivata 0. z=3: a=3, derivata 1. La z=0 derivata clasică nu există.'],
    ['De ce ai nevoie de activări neliniare pentru XOR?', 'Mai multe transformări afine succesive se compun într-o singură transformare afină. XOR nu este liniar separabil.'],
  ]],
  ['Computer Vision', [
    ['Diferența dintre clasificare, detecție și segmentare semantică?', 'Clasificare: etichetă de imagine. Detecție: clase și dreptunghiuri. Segmentare semantică: o clasă pentru fiecare pixel.'],
    ['Cum calculezi o celulă a ieșirii unui filtru?', 'Suprapui nucleul pe fereastra imaginii, înmulțești poziție cu poziție și însumezi. Verifici convenția pentru întoarcerea nucleului.'],
    ['Imagine 7×7, nucleu 3×3, padding 1, stride 2. Ce dimensiune obții?', '⌊(7+2·1−3)/2⌋+1=4 pe axă, deci 4×4, cu dilatare 1.'],
    ['Ce face max pooling pe fereastra [[1,5],[4,2]]?', 'Returnează maximul 5. Stride și dimensiunea ferestrei determină câte valori de ieșire ai.'],
  ]],
  ['NLP', [
    ['Ce face tokenizarea?', 'Descompune textul în unități, de exemplu cuvinte, subcuvinte sau caractere.'],
    ['Cu vocabular [robot,luna], care este BoW pentru „robot luna robot”?', '[2,1]. BoW numără aparițiile în ordinea vocabularului.'],
    ['Ce este df în TF-IDF și ce se întâmplă dacă df=N?', 'df este numărul de documente care conțin termenul. În varianta IDF=ln(N/df), df=N dă IDF=0.'],
    ['Cum diferă bigramele de embeddings?', 'Bigramele rețin perechi adiacente și deci ordine locală. Embeddings codifică unități ca vectori denși învățați sau furnizați de un model.'],
  ]],
];

const cards = topics.flatMap(([topic, pairs], group) => pairs.map(([question, answer], index) => ({
  id: `${group}-${index}`, topic, group: String(group), question, answer,
})));
const key = 'fia-midterm-2-card-progress-v1';
const byId = (id) => document.getElementById(id);
const topicFilter = byId('topic');
const reviewFilter = byId('review');
const answer = byId('answer');
const flip = byId('flip');
const again = byId('again');
const known = byId('known');
const previous = byId('previous');
const next = byId('next');
let current = 0;
let visibleCards = cards;
let statuses = {};

try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) statuses = saved;
} catch {
  // Practice still works when the browser blocks or clears storage.
}

topics.forEach(([topic], index) => topicFilter.add(new Option(topic, String(index))));

function reveal(show) {
  answer.hidden = !show;
  flip.textContent = show ? 'Ascunde răspunsul' : 'Arată răspunsul';
  flip.setAttribute('aria-expanded', String(show));
  again.disabled = !show;
  known.disabled = !show;
}

function renderCard() {
  const card = visibleCards[current];
  const learned = cards.filter(({ id }) => statuses[id] === 'known').length;
  const review = cards.filter(({ id }) => statuses[id] === 'again').length;
  byId('position').textContent = card ? `Card ${current + 1} / ${visibleCards.length}` : '0 carduri';
  byId('mastered').textContent = `${learned} / ${cards.length} învățate · ${review} de repetat`;
  byId('progress').max = cards.length;
  byId('progress').value = learned;
  byId('card-topic').textContent = card?.topic ?? '';
  byId('question').textContent = card?.question ?? 'Nu ai carduri marcate pentru repetare aici.';
  answer.textContent = card?.answer ?? '';
  flip.disabled = !card;
  previous.disabled = visibleCards.length < 2;
  next.disabled = visibleCards.length < 2;
  reveal(false);
}

function applyFilters(start) {
  visibleCards = cards.filter((card) => (topicFilter.value === 'all' || card.group === topicFilter.value)
    && (!reviewFilter.checked || statuses[card.id] === 'again'));
  current = Math.min(start, Math.max(0, visibleCards.length - 1));
  renderCard();
}

function move(offset) {
  if (visibleCards.length < 2) return;
  current = (current + offset + visibleCards.length) % visibleCards.length;
  renderCard();
}

function mark(status) {
  const card = visibleCards[current];
  if (!card || answer.hidden) return;
  statuses[card.id] = status;
  try {
    localStorage.setItem(key, JSON.stringify(statuses));
  } catch {
    // Keep the current session usable without persistent storage.
  }
  if (reviewFilter.checked && status === 'known') {
    applyFilters(current);
  } else {
    current = (current + 1) % visibleCards.length;
    renderCard();
  }
  if (flip.disabled) reviewFilter.focus({ preventScroll: true });
  else flip.focus({ preventScroll: true });
}

topicFilter.addEventListener('change', () => applyFilters(0));
reviewFilter.addEventListener('change', () => applyFilters(0));
flip.addEventListener('click', () => reveal(answer.hidden));
previous.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
again.addEventListener('click', () => mark('again'));
known.addEventListener('click', () => mark('known'));

document.querySelector('.deck').addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches('input, select')) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  } else if (event.key === ' ' && !event.target.matches('button') && !flip.disabled) {
    event.preventDefault();
    reveal(answer.hidden);
  } else if (event.key === '1' || event.key === '2') {
    mark(event.key === '1' ? 'again' : 'known');
  }
});

renderCard();
