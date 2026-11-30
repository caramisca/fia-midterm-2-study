const topics = [
  ['Agents', [
    ['What makes an agent rational?', 'It chooses the action with the highest expected performance given its percept history, knowledge, and available actions.'],
    ['What does PEAS stand for?', 'Performance measure, Environment, Actuators, Sensors. In Minesweeper: win without a mine, the board, click or flag, revealed clues.'],
    ['Why is Minesweeper partially observable and sequential?', 'Hidden cells conceal mines. Clicking reveals information that influences future moves.'],
    ['How do reflex, goal-based, and utility-based agents differ?', 'A reflex agent applies rules to percepts. A goal-based agent plans toward a target state. A utility-based agent can rank outcomes.'],
  ]],
  ['Goal trees', [
    ['When does an AND node succeed? What about OR?', 'AND requires every subgoal to succeed. OR succeeds when at least one alternative succeeds.'],
    ['How do you represent G if it follows from A and B together or from C alone?', 'G = OR(AND(A,B), C). The rules are A ∧ B → G and C → G.'],
    ['What are the five parts of a search problem?', 'Initial state, available actions, transitions, goal test, and path cost.'],
    ['What is a state, and what extra information can a search node hold?', 'A state describes a situation. A search node can hold the parent, action, depth, and cost for a particular path to that state.'],
  ]],
  ['Expert systems', [
    ['Where does forward chaining start?', 'Start with known facts. Fire rules with satisfied premises until you reach the goal or derive no new facts.'],
    ['Where does backward chaining start?', 'Start with the goal. Find rules that conclude it and prove their premises as subgoals.'],
    ['Given A, B, A ∧ B → C, and C → D, give the forward trace.', 'A and B derive C, then C derives D. To prove D backward, check C, then A and B.'],
    ['What does failure to prove a fact mean in an open-world model?', 'The fact remains unknown. Treat failure as false only if the problem assumes a closed world.'],
  ]],
  ['Search', [
    ['What do UCS, Greedy, and A* prioritize?', 'UCS minimizes g (cost so far), Greedy minimizes h (estimated cost remaining), and A* minimizes g+h.'],
    ['How do BFS, DFS, and IDS choose nodes?', 'BFS removes FIFO and finds a path with the fewest edges. DFS removes LIFO. IDS repeats DFS with depth limits 0,1,2,…'],
    ['When do UCS and A* test for the goal? What if you find a lower g?', 'Test the node on removal from the frontier. Lower g and update the parent if you find a cheaper path. Reopen closed states when the variant requires it.'],
    ['What is the difference between admissible and consistent heuristics?', 'Admissible: h(n)≤h*(n). Consistent: h(n)≤c(n,m)+h(m) on every edge, with h(goal)=0. Consistency supports A* graph search with permanent closure.'],
  ]],
  ['Minimax and alpha–beta', [
    ['Which nodes take the minimum and which take the maximum?', 'MAX maximizes and MIN minimizes. Compute values from leaves to root using utilities from MAX’s perspective.'],
    ['How do you update α and β? When do you prune?', 'At MAX: α←max(α,value). At MIN: β←min(β,value). Prune the remaining children when α≥β.'],
    ['MAX has MIN(3,5) and MIN(2,9), left to right. What gets pruned?', 'The first MIN returns 3, so α=3. At the second, β=2 after its first leaf. Since 2≤3, prune 9 and choose the first child with value 3.'],
    ['How does visit order affect alpha–beta?', 'It changes where pruning occurs and how many nodes are evaluated. The minimax value at the root stays the same.'],
  ]],
  ['CSPs and Minesweeper', [
    ['What are the components of a CSP?', 'Variables X, their domains D, and constraints C. A solution assigns values to all variables while satisfying C.'],
    ['What does REVISE(X,Y) do in AC-3?', 'It removes values from D(X) if they have no support in D(Y). If D(X) changes, reconsider relevant arcs into X. An empty domain signals conflict.'],
    ['Given A+B=1 and A+B+C=1, with 0 meaning safe, what follows?', 'Subtract to get C=0. A and B are individually undetermined, and exactly one is a mine.'],
    ['What does MRV mean, and what can you do if propagation stalls?', 'Minimum remaining values selects the unassigned variable with the smallest domain. Try a value, propagate, and backtrack on conflict.'],
  ]],
  ['ML and one-shot learning', [
    ['How do supervised, unsupervised, and reinforcement learning differ?', 'Supervised learning uses labels. Unsupervised learning finds structure without labels. Reinforcement learning improves decisions from rewards.'],
    ['How does the symbolic one-shot model start? How do you handle a new positive?', 'The first positive supplies parts and relations. A positive with a new variation can lead to generalization.'],
    ['What is a near miss? When do you use require-link or forbid-link?', 'It is a negative example very close to a positive. Use require-link for a missing necessary relation. Use forbid-link for an unwanted relation that appears.'],
    ['What do climb-tree, extend-set, close-interval, and drop-link do?', 'They generalize by using a broader category, extending a set, widening a range, or removing a restriction, respectively.'],
  ]],
  ['Identification trees', [
    ['What is the entropy formula? What are the entropies of 4+/0− and 2+/2−?', 'H=−Σpᵢ log₂pᵢ, with 0 log₂0=0. The entropies are 0 and 1 bit.'],
    ['What does disorder mean for a test?', 'It is the average child entropy, weighted by each child’s fraction nᵥ/n. Choose the lowest disorder and repeat in mixed branches.'],
    ['One branch has 2 pure examples and the other has 6 evenly split. Find disorder.', 'D=(2/8)·0+(6/8)·1=0.75. For a 5+/3− parent, gain≈0.954−0.75=0.204 bits.'],
    ['How are information gain and disorder related?', 'Gain=H(parent)−disorder. For the same parent, lower disorder means higher gain.'],
  ]],
  ['Classification and ensembles', [
    ['What are the linear and logistic outputs for z=0? Which class at p≥0.5?', 'Linear: 0. Logistic: sigmoid(0)=0.5. Under the given threshold rule, the class is 1.'],
    ['How do Random Forest and boosting differ?', 'Random Forest aggregates trees trained with resampling and random feature subsets. Boosting adds models sequentially to improve the ensemble.'],
    ['What do precision, recall, and macro-F1 measure?', 'Precision=TP/(TP+FP), recall=TP/(TP+FN). F1 is their harmonic mean. Macro-F1 averages the F1 score of each class equally.'],
    ['What is the target in Lab 3 and how do you evaluate on unseen species?', 'The target is the mushroom family. Keep each species in one split and fit transformations on each training fold.'],
  ]],
  ['Neural networks', [
    ['What does a neuron compute in the forward pass?', 'First z=w·x+b, then a=φ(z). During training, the loss compares the prediction with its target.'],
    ['What is the gradient descent step?', 'w←w−η·∂L/∂w. Backpropagation finds derivatives by the chain rule.'],
    ['For ReLU, give a and its derivative at z=−2 and z=3.', 'At z=−2, a=0 and derivative=0. At z=3, a=3 and derivative=1. The ordinary derivative is undefined at z=0.'],
    ['Why do you need nonlinear activations to learn XOR?', 'Successive affine transformations collapse into one affine transformation. XOR is not linearly separable.'],
  ]],
  ['Computer Vision', [
    ['How do classification, detection, and semantic segmentation differ?', 'Classification gives an image label. Detection gives classes and bounding boxes. Semantic segmentation labels each pixel.'],
    ['How do you compute one filter output cell?', 'Align the kernel with the image window, multiply corresponding entries, and sum. Check whether the kernel should be flipped.'],
    ['For a 7×7 image, 3×3 kernel, padding 1, and stride 2, what is the output?', '⌊(7+2·1−3)/2⌋+1=4 per axis, so 4×4 with dilation 1.'],
    ['What does max pooling return for the window [[1,5],[4,2]]?', 'It returns 5. Stride and window size determine how many outputs you get.'],
  ]],
  ['NLP', [
    ['What does tokenization do?', 'It splits text into units such as words, subwords, or characters.'],
    ['With vocabulary [robot,moon], what is the BoW vector for “robot moon robot”?', '[2,1]. Bag-of-words counts occurrences in vocabulary order.'],
    ['What is df in TF-IDF and what happens when df=N?', 'df is the number of documents containing the term. With IDF=ln(N/df), df=N gives IDF=0.'],
    ['How do bigrams and embeddings differ?', 'Bigrams preserve adjacent pairs, which encode local order. Embeddings represent units with dense vectors learned or produced by a model.'],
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
const cardRating = byId('card-rating');
const clearCardReview = byId('clear-card-review');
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
  flip.textContent = show ? 'Hide answer' : 'Show answer';
  flip.setAttribute('aria-expanded', String(show));
  flip.classList.toggle('primary', !show);
  cardRating.hidden = !show;
}

function renderCard() {
  const card = visibleCards[current];
  const learned = cards.filter(({ id }) => statuses[id] === 'known').length;
  const review = cards.filter(({ id }) => statuses[id] === 'again').length;
  byId('position').textContent = card ? `Card ${current + 1} / ${visibleCards.length}` : '0 cards';
  byId('mastered').textContent = `${learned} / ${cards.length} learned · ${review} to review`;
  byId('progress').max = cards.length;
  byId('progress').value = learned;
  byId('card-topic').textContent = card?.topic ?? '';
  byId('question').textContent = card?.question ?? 'No cards to review in this topic.';
  answer.textContent = card?.answer ?? '';
  flip.disabled = !card;
  byId('deck-actions').hidden = !card;
  clearCardReview.hidden = Boolean(card);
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
  if (flip.disabled) clearCardReview.focus({ preventScroll: true });
  else flip.focus({ preventScroll: true });
}

topicFilter.addEventListener('change', () => applyFilters(0));
reviewFilter.addEventListener('change', () => applyFilters(0));
flip.addEventListener('click', () => reveal(answer.hidden));
previous.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
again.addEventListener('click', () => mark('again'));
known.addEventListener('click', () => mark('known'));
clearCardReview.addEventListener('click', () => {
  reviewFilter.checked = false;
  applyFilters(0);
  flip.focus();
});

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

const siteHeader = document.querySelector('.site-header');
if ('ResizeObserver' in window) {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--sticky-offset', `${siteHeader.offsetHeight}px`);
  }).observe(siteHeader);
}

const heroThreads = document.querySelector('.hero-threads');
const threadContext = heroThreads?.getContext('2d');

if (threadContext) {
  const { width, height } = heroThreads;
  const gradient = threadContext.createLinearGradient(width * .02, height, width, height * .22);
  gradient.addColorStop(0, 'rgba(73, 159, 215, 0)');
  gradient.addColorStop(.48, 'rgba(84, 166, 218, .22)');
  gradient.addColorStop(.84, 'rgba(84, 166, 218, .32)');
  gradient.addColorStop(1, 'rgba(46, 125, 183, .16)');
  threadContext.strokeStyle = gradient;
  threadContext.lineWidth = 1.2;

  for (let index = 0; index < 32; index += 1) {
    const offset = index / 31;
    threadContext.beginPath();
    threadContext.moveTo(width * -.12, height * (1.14 + .28 * offset));
    threadContext.bezierCurveTo(
      width * .29, height * (1 + .25 * offset),
      width * (.52 - .12 * offset), height * (.18 + .82 * offset),
      width * 1.06, height * (.13 + .37 * offset),
    );
    threadContext.stroke();
  }
}
