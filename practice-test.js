const practiceBank = [
  // Topic 2
  {
    prompt: 'Prototypes A=(0,0), B=(6,0), and C=(3,6) classify X=(4,2). Which is closest by Euclidean distance, and what is the pairwise A/B boundary?',
    choices: ['A, with boundary x=3', 'B, with boundary x=3', 'B, with boundary y=3', 'B and C tie, with boundary x=3'],
    correct: 1,
    explanation: 'Squared distances are 20, 8, and 17. B is closest. A and B have the same y coordinate, so their bisector is x=(0+6)/2=3.',
  },
  {
    prompt: 'For X=(3,1), the training points are A=(2,1) Red, B=(4,0) Blue, and C=(3,3) Blue. What do k=1 and k=3 predict using unweighted Euclidean k-NN?',
    choices: ['Blue, then Red', 'Red, then Red', 'Blue, then Blue', 'Red, then Blue'],
    correct: 3,
    explanation: 'The squared distances are 1, 2, and 4. The nearest point A is Red. All three vote for k=3, so Blue wins 2–1.',
  },
  {
    prompt: 'X=(2,0), U=(2,0), and V=(3,3). Which reference wins by cosine similarity?',
    choices: ['U, with cosine 1', 'V, because its dot product is 6', 'V, with cosine 1', 'U and V tie'],
    correct: 0,
    explanation: 'U points in exactly the same direction as X, so its cosine is 1. V has the larger raw dot product, but normalizing gives cos(X,V)=1/√2≈0.707.',
  },
  {
    prompt: 'A test splits 8 examples into one pure branch of size 2 and one 50/50 branch of size 6. What is the weighted disorder in bits?',
    correct: 0.75,
    explanation: 'The pure branch has entropy 0 and the evenly split branch has entropy 1. Weighted disorder is (2/8)·0+(6/8)·1=0.75.',
  },
  {
    prompt: 'The unknown branch of an identification tree has 2 positives and 2 negatives. Test Color places both positives in Red and both negatives in Blue. What is the local information gain in bits?',
    correct: 1,
    explanation: 'The mixed branch starts at entropy 1. Both new branches are pure, so local weighted disorder is 0 and the gain is 1 bit. Use the four local examples as the denominator.',
  },
  {
    prompt: 'The examples are 1:+, 3:+, 5:−, and 7:−. Among the adjacent midpoints, which t minimizes weighted disorder for x≤t?',
    correct: 4,
    explanation: 'Try 2, 4, and 6. At t=4, the left branch has only positives and the right branch only negatives. The weighted disorder is zero.',
  },
  // Topic 3
  {
    prompt: 'For the linear model f(x)=12x+8, what is the prediction when x=2.5?',
    correct: 38,
    explanation: 'Multiply x by the slope, then add the intercept: 12·2.5+8=38.',
  },
  {
    prompt: 'The actual outputs at x=1 and x=2 are 4 and 8. A model predicts ŷ=3x+1. What is its MSE?',
    correct: 0.5,
    explanation: 'Predictions are 4 and 7, so squared errors are 0 and 1. MSE=(0+1)/2=0.5.',
  },
  {
    prompt: 'For J(a)=(a−5)², start at a=1 with η=0.2. What is a after one gradient descent update?',
    correct: 2.6,
    explanation: 'J′(1)=2(1−5)=−8. Subtract the scaled gradient: 1−0.2(−8)=2.6.',
  },
  {
    prompt: 'Fit ŷ=ax+b to (1,4) and (3,8) with MSE. Start from a=1, b=1, and η=0.1. What are a and b after one simultaneous update?',
    choices: ['a=1.6, b=2.4', 'a=−0.4, b=0.4', 'a=2.4, b=1.6', 'a=1.7, b=1.3'],
    correct: 2,
    explanation: 'The residuals ŷ−y are −2 and −4. Since 2/n=1, the gradients are −2−4·3=−14 and −2−4=−6. The updated parameters are 2.4 and 1.6.',
  },
  {
    prompt: 'Degrees 1, 3, and 10 have (training loss, validation loss) of (25,26), (6,7), and (0,24). Which degree should you select, and which overfits?',
    choices: ['Select 10. Degree 1 overfits.', 'Select 3. Degree 10 overfits.', 'Select 1. Degree 3 overfits.', 'Select 3. Degree 1 overfits.'],
    correct: 1,
    explanation: 'Degree 3 has the lowest validation loss, 7. Degree 10 fits the training set perfectly but validation loss rises to 24. Degree 1 has high loss on both sets and underfits.',
  },
  {
    prompt: 'In logistic regression z=2x−6, using class 1 for sigmoid(z)≥0.5, what is the boundary and what happens at x=2?',
    choices: ['Boundary x=2, p=0.500, class 1', 'Boundary x=3, p=0.881, class 1', 'Boundary x=6, p=0.119, class 0', 'Boundary x=3, p=0.119, class 0'],
    correct: 3,
    explanation: 'Solve z=0 to get x=3. At x=2, z=−2 and sigmoid(−2)≈0.119, which is below 0.5.',
  },
  {
    prompt: 'A classification ensemble votes B, A, B, C, B. A separate regression ensemble outputs 40, 64, and 76. What are the majority label and equal-weight mean?',
    choices: ['B and 60', 'A and 60', 'B and 64', 'C and 180'],
    correct: 0,
    explanation: 'B has three of five votes. The regression mean is (40+64+76)/3=60.',
  },
  {
    prompt: 'Accuracy rises from 80% to 92%. What is the relative error reduction as a percentage? Enter the percentage number.',
    correct: 60,
    explanation: 'The errors are 20% and 8%. Divide their difference by the original error: (20−8)/20=0.60, or 60%. The accuracy gain is 12 percentage points.',
  },
];

const practiceForm = document.getElementById('practice-test');
const practiceQuestions = document.getElementById('practice-questions');
const quizSession = document.getElementById('quiz-session');
const quizResults = document.getElementById('quiz-results');
const quizScore = document.getElementById('practice-score');
const quizPosition = document.getElementById('quiz-position');
const quizAnswered = document.getElementById('quiz-answered');
const quizProgress = document.getElementById('quiz-progress');
const quizPrevious = document.getElementById('quiz-previous');
const quizAdvance = document.getElementById('quiz-advance');
const quizRestart = document.getElementById('quiz-restart');
const quizBackToScore = document.getElementById('quiz-back-to-score');
const practiceLayoutKey = 'fia-topics-2-3-practice-layout-v1';
let practiceItems = [];
let previousPracticeLayout;
let quizIndex = 0;
let reviewing = false;

try {
  previousPracticeLayout = JSON.parse(sessionStorage.getItem(practiceLayoutKey));
} catch {
  // The quiz can still reshuffle within this page if storage is unavailable.
}

function shuffledIndices(count) {
  const order = Array.from({ length: count }, (_, index) => index);
  for (let end = order.length - 1; end > 0; end -= 1) {
    const other = Math.floor(Math.random() * (end + 1));
    [order[end], order[other]] = [order[other], order[end]];
  }
  return order;
}

function startPracticeAttempt(focusQuestion) {
  const questionOrder = shuffledIndices(practiceBank.length);
  if (questionOrder.every((index, position) => index === previousPracticeLayout?.questions?.[position])) {
    [questionOrder[0], questionOrder[1]] = [questionOrder[1], questionOrder[0]];
  }
  const correctPositions = [];

  practiceItems = questionOrder.map((questionIndex) => {
    const question = practiceBank[questionIndex];
    let choiceOrder = [];
    if (question.choices) {
      choiceOrder = shuffledIndices(question.choices.length);
      const correctPosition = choiceOrder.indexOf(question.correct);
      if (correctPosition === previousPracticeLayout?.correctPositions?.[questionIndex]) {
        const offset = 1 + Math.floor(Math.random() * (choiceOrder.length - 1));
        const nextPosition = (correctPosition + offset) % choiceOrder.length;
        [choiceOrder[correctPosition], choiceOrder[nextPosition]] = [choiceOrder[nextPosition], choiceOrder[correctPosition]];
      }
      correctPositions[questionIndex] = choiceOrder.indexOf(question.correct);
    }
    return { question, questionIndex, choiceOrder, value: '' };
  });

  previousPracticeLayout = { questions: questionOrder, correctPositions };
  try {
    sessionStorage.setItem(practiceLayoutKey, JSON.stringify(previousPracticeLayout));
  } catch {
    // Keep the current layout in memory even when the browser blocks storage.
  }
  quizIndex = 0;
  reviewing = false;
  renderPracticeQuestion(focusQuestion);
}

function readPracticeNumber(answer) {
  const parts = answer.replaceAll('−', '-').replaceAll(',', '.').split('/').map((part) => part.trim());
  if (parts.length > 2 || parts.some((part) => !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(part))) return NaN;
  const [numerator, denominator = 1] = parts.map(Number);
  return numerator / denominator;
}

function hasCorrectAnswer({ question, value }) {
  return question.choices
    ? value === String(question.correct)
    : Math.abs(readPracticeNumber(value) - question.correct) < 0.0005;
}

function updateQuizAnswerCount() {
  quizAnswered.textContent = reviewing ? 'Answer review' : `${practiceItems.filter(({ value }) => value !== '').length} answered`;
}

function renderPracticeQuestion(focusQuestion) {
  const item = practiceItems[quizIndex];
  const { question, questionIndex, choiceOrder, value } = item;
  const fieldset = document.createElement('fieldset');
  fieldset.className = 'practice-question';
  if (reviewing) fieldset.disabled = true;
  const legend = document.createElement('legend');
  legend.textContent = question.prompt;
  legend.tabIndex = -1;
  fieldset.append(legend);
  const name = `practice-answer-${questionIndex + 1}`;

  if (question.choices) {
    const choices = document.createElement('div');
    choices.className = 'practice-options';
    for (const choiceIndex of choiceOrder) {
      const label = document.createElement('label');
      label.className = 'practice-option';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = name;
      input.value = String(choiceIndex);
      input.checked = value === input.value;
      label.append(input, document.createTextNode(question.choices[choiceIndex]));
      if (reviewing && (choiceIndex === question.correct || input.checked)) {
        const note = document.createElement('span');
        note.className = 'practice-choice-note';
        note.textContent = choiceIndex === question.correct ? 'Correct answer' : 'Your answer';
        label.append(note);
      }
      choices.append(label);
    }
    fieldset.append(choices);
  } else {
    const label = document.createElement('label');
    label.className = 'practice-number';
    const input = document.createElement('input');
    input.name = name;
    input.inputMode = 'decimal';
    input.value = value;
    input.setAttribute('aria-describedby', 'quiz-number-hint quiz-number-error');
    label.append(document.createTextNode('Your answer'), input);
    const hint = document.createElement('p');
    hint.id = 'quiz-number-hint';
    hint.className = 'small';
    hint.textContent = 'Use a decimal or fraction. For percentages, enter the number only.';
    const error = document.createElement('p');
    error.id = 'quiz-number-error';
    error.className = 'quiz-error';
    fieldset.append(label, hint, error);
  }

  if (reviewing) {
    const correct = hasCorrectAnswer(item);
    const expected = question.choices ? question.choices[question.correct] : question.correct;
    const feedback = document.createElement('p');
    feedback.className = 'practice-feedback';
    feedback.dataset.result = correct ? 'correct' : 'review';
    const status = document.createElement('strong');
    status.textContent = correct ? 'Correct' : value ? 'Incorrect' : 'Unanswered';
    const answerNote = correct ? '' : ` The correct answer is ${expected}.`;
    feedback.append(status, document.createTextNode(`.${answerNote} ${question.explanation}`));
    fieldset.append(feedback);
  }

  practiceQuestions.replaceChildren(fieldset);
  quizPosition.textContent = `Question ${quizIndex + 1} of ${practiceItems.length}`;
  quizProgress.max = practiceItems.length;
  quizProgress.value = quizIndex + 1;
  updateQuizAnswerCount();
  quizPrevious.disabled = quizIndex === 0;
  quizAdvance.textContent = quizIndex < practiceItems.length - 1 ? 'Next question' : reviewing ? 'Back to score' : 'See results';
  quizRestart.hidden = reviewing;
  quizBackToScore.hidden = !reviewing || quizIndex === practiceItems.length - 1;
  quizResults.hidden = true;
  quizSession.hidden = false;
  if (focusQuestion) legend.focus();
}

function showQuizResults() {
  const score = practiceItems.filter(hasCorrectAnswer).length;
  const unanswered = practiceItems.filter(({ value }) => value === '').length;
  quizScore.textContent = `${score} of ${practiceItems.length} correct`;
  document.getElementById('quiz-summary').textContent = unanswered
    ? `${unanswered} unanswered. Review each question to see how to solve it.`
    : 'Review each question to see how to solve it.';
  quizSession.hidden = true;
  quizResults.hidden = false;
  quizScore.focus();
}

practiceQuestions.addEventListener('input', (event) => {
  const input = event.target;
  practiceItems[quizIndex].value = input.value.trim();
  if (input.hasAttribute('aria-invalid')) {
    input.removeAttribute('aria-invalid');
    document.getElementById('quiz-number-error').textContent = '';
  }
  updateQuizAnswerCount();
});

practiceForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (quizSession.hidden) return;
  const { question, value } = practiceItems[quizIndex];
  if (!reviewing && !question.choices && value && !Number.isFinite(readPracticeNumber(value))) {
    const input = practiceQuestions.querySelector('input');
    input.setAttribute('aria-invalid', 'true');
    document.getElementById('quiz-number-error').textContent = 'Enter a number such as 0.5 or 1/2, or leave it blank to skip.';
    input.focus();
    return;
  }
  if (quizIndex === practiceItems.length - 1) {
    showQuizResults();
  } else {
    quizIndex += 1;
    renderPracticeQuestion(true);
  }
});

quizPrevious.addEventListener('click', () => {
  quizIndex -= 1;
  renderPracticeQuestion(true);
});

document.getElementById('quiz-review').addEventListener('click', () => {
  reviewing = true;
  quizIndex = Math.max(0, practiceItems.findIndex((item) => !hasCorrectAnswer(item)));
  renderPracticeQuestion(true);
});

quizBackToScore.addEventListener('click', showQuizResults);

practiceForm.addEventListener('reset', (event) => {
  event.preventDefault();
  startPracticeAttempt(true);
});

startPracticeAttempt(false);
practiceForm.hidden = false;
