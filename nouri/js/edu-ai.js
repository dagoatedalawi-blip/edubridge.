(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const STORE = "edubridge-edu-ai-v1";
  const THEME = "edubridge-theme";

  const lessonInfo = {
    numbers: {
      title: "Rational and real numbers",
      slug: "rational-numbers",
      desc: "Fractions, roots, powers and the number system.",
      color: "violet"
    },
    algebra: {
      title: "Polynomials and factorisation",
      slug: "polynomials",
      desc: "Working with algebraic expressions and their structure.",
      color: "blue"
    },
    equations: {
      title: "Equations and inequalities",
      slug: "equations",
      desc: "Solving expressions while keeping both sides balanced.",
      color: "pink"
    },
    geometry: {
      title: "Geometry and measurement",
      slug: "geometry",
      desc: "Shapes, angle relationships, area, volume and Pythagoras.",
      color: "green"
    },
    functions: {
      title: "Coordinate geometry and functions",
      slug: "functions",
      desc: "Coordinates, rules, graphs and transformations.",
      color: "orange"
    },
    probability: {
      title: "Statistics and probability",
      slug: "statistics-probability",
      desc: "Averages, data displays and chance.",
      color: "cyan"
    }
  };

  const questions = [
    {
      id: "n1",
      skill: "numbers",
      level: "application",
      topic: "Rational and real numbers",
      q: "Simplify √48.",
      options: ["4√3", "3√4", "6√2", "8√3"],
      a: 0,
      why: "√48 = √(16 × 3) = √16 × √3 = 4√3."
    },
    {
      id: "a1",
      skill: "algebra",
      level: "application",
      topic: "Polynomials and factorisation",
      q: "Expand (2x − 3)(x + 4).",
      options: [
        "2x² + 5x − 12",
        "2x² + 8x − 12",
        "2x² − 5x + 12",
        "2x² + 11x − 12"
      ],
      a: 0,
      why: "Multiply each term: 2x·x + 2x·4 − 3·x − 3·4 = 2x² + 8x − 3x − 12 = 2x² + 5x − 12."
    },
    {
      id: "e1",
      skill: "equations",
      level: "application",
      topic: "Equations and inequalities",
      q: "Solve: 3(2x − 1) − 4 = x + 10.",
      options: ["x = 3", "x = 17/5", "x = 5", "x = 17"],
      a: 1,
      why: "Expand: 6x − 3 − 4 = x + 10. Then 6x − 7 = x + 10, so 5x = 17 and x = 17/5."
    },
    {
      id: "g1",
      skill: "geometry",
      level: "application",
      topic: "Geometry and measurement",
      q: "A right triangle has shorter sides 6 cm and 8 cm. What is its hypotenuse?",
      options: ["9 cm", "10 cm", "12 cm", "14 cm"],
      a: 1,
      why: "By Pythagoras, c² = 6² + 8² = 36 + 64 = 100, so c = 10 cm."
    },
    {
      id: "f1",
      skill: "functions",
      level: "application",
      topic: "Coordinate geometry and functions",
      q: "A straight line passes through (0, 4) and (2, 0). Which equation matches it?",
      options: [
        "y = 2x + 4",
        "y = −2x + 4",
        "y = −x + 2",
        "y = 4x − 2"
      ],
      a: 1,
      why: "The slope is (0 − 4)/(2 − 0) = −2. Since the line crosses the y-axis at 4, its equation is y = −2x + 4."
    },
    {
      id: "p1",
      skill: "probability",
      level: "application",
      topic: "Statistics and probability",
      q: "A bag has 3 red, 2 blue and 1 green counter. What is the probability of not choosing blue?",
      options: ["1/3", "1/2", "2/3", "5/6"],
      a: 2,
      why: "There are 6 counters total and 4 are not blue. The probability is 4/6 = 2/3."
    },
    {
      id: "n2",
      skill: "numbers",
      level: "followup",
      topic: "Rational and real numbers",
      q: "Which statement is true?",
      options: [
        "√5 > 2.3",
        "√5 < 2.3 < √6",
        "√6 < 2.3",
        "√5 = 2.3"
      ],
      a: 1,
      why: "√5 is about 2.236 and √6 is about 2.449, so 2.3 lies between them.",
      easyQ: "Calculate −3/4 + 5/6.",
      easyOptions: ["1/12", "−1/12", "1/2", "−19/12"],
      easyA: 0,
      easyWhy: "Use denominator 12: −9/12 + 10/12 = 1/12."
    },
    {
      id: "a2",
      skill: "algebra",
      level: "followup",
      topic: "Polynomials and factorisation",
      q: "Factorise x² + 7x + 12.",
      options: [
        "(x + 3)(x + 4)",
        "(x + 2)(x + 6)",
        "(x − 3)(x − 4)",
        "(x + 1)(x + 12)"
      ],
      a: 0,
      why: "We need two numbers that multiply to 12 and add to 7: 3 and 4. Therefore x² + 7x + 12 = (x + 3)(x + 4).",
      easyQ: "Simplify 5a + 3a − 2a.",
      easyOptions: ["6a", "10a", "8a", "a"],
      easyA: 0,
      easyWhy: "These are like terms, so combine the coefficients: 5 + 3 − 2 = 6. The result is 6a."
    },
    {
      id: "e2",
      skill: "equations",
      level: "followup",
      topic: "Equations and inequalities",
      q: "Solve the inequality: 2(3x − 4) > 4x + 6.",
      options: ["x > 7", "x < 7", "x > −7", "x < −7"],
      a: 0,
      why: "Expand: 6x − 8 > 4x + 6. Subtract 4x: 2x − 8 > 6. Add 8: 2x > 14, so x > 7.",
      easyQ: "Solve 4x − 7 = 13.",
      easyOptions: ["x = 4", "x = 5", "x = 6", "x = 7"],
      easyA: 1,
      easyWhy: "Add 7 to both sides: 4x = 20. Divide both sides by 4: x = 5."
    },
    {
      id: "g2",
      skill: "geometry",
      level: "followup",
      topic: "Geometry and measurement",
      q: "A cylinder has radius 3 cm and height 5 cm. What is its volume?",
      options: ["15π cm³", "30π cm³", "45π cm³", "90π cm³"],
      a: 2,
      why: "Cylinder volume is V = πr²h. Substitute r = 3 and h = 5: V = π × 9 × 5 = 45π cm³.",
      easyQ: "A rectangle is 7 cm long and 4 cm wide. What is its area?",
      easyOptions: ["11 cm²", "22 cm²", "28 cm²", "32 cm²"],
      easyA: 2,
      easyWhy: "Area of a rectangle = length × width = 7 × 4 = 28 cm²."
    },
    {
      id: "f2",
      skill: "functions",
      level: "followup",
      topic: "Coordinate geometry and functions",
      q: "For f(x) = 3x − 2, what is f(4)?",
      options: ["8", "10", "12", "14"],
      a: 1,
      why: "Substitute x = 4: f(4) = 3(4) − 2 = 12 − 2 = 10.",
      easyQ: "What is the horizontal coordinate of the point (−3, 5)?",
      easyOptions: ["−3", "5", "3", "−5"],
      easyA: 0,
      easyWhy: "The first number in an ordered pair (x, y) is the horizontal coordinate, so x = −3."
    },
    {
      id: "p2",
      skill: "probability",
      level: "followup",
      topic: "Statistics and probability",
      q: "Find the mean of 2, 4, 6 and 8.",
      options: ["4", "5", "6", "20"],
      a: 1,
      why: "Add the values: 2 + 4 + 6 + 8 = 20. Divide by the 4 values: mean = 20/4 = 5.",
      easyQ: "A fair coin is tossed once. What is the probability of heads?",
      easyOptions: ["0", "1/4", "1/2", "1"],
      easyA: 2,
      easyWhy: "There are two equally likely outcomes, heads and tails. One of the two outcomes is heads, so the probability is 1/2."
    }
  ];

  function read() {
    try {
      return JSON.parse(localStorage.getItem(STORE) || "{}");
    } catch {
      return {};
    }
  }

  function save(data) {
    localStorage.setItem(STORE, JSON.stringify(data));
  }

  function setMascot(state) {
    document.querySelectorAll("[data-mascot]").forEach(m => {
      m.classList.remove(
        "is-correct",
        "is-wrong",
        "is-thinking",
        "is-celebrate"
      );

      if (state) {
        m.classList.add(state);
      }
    });
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME);

    if (saved) {
      document.documentElement.dataset.theme = saved;
    }

    const btn = $("[data-theme-toggle]");

    if (btn) {
      const update = () => {
        const light =
          document.documentElement.dataset.theme === "light";

        btn.innerHTML =
          (light ? "☾" : "☼") +
          " <span>" +
          (light ? "Dark mode" : "Light mode") +
          "</span>";
      };

      update();

      btn.addEventListener("click", () => {
        const next =
          document.documentElement.dataset.theme === "light"
            ? "dark"
            : "light";

        document.documentElement.dataset.theme = next;
        localStorage.setItem(THEME, next);

        update();
      });
    }
  }

  function toast(msg) {
    const t = $("[data-toast]");

    if (t) {
      t.textContent = msg;
      t.classList.add("show");

      setTimeout(() => {
        t.classList.remove("show");
      }, 2400);
    }
  }

  function initHome() {
    document.querySelectorAll("[data-subject]").forEach(card => {
      card.addEventListener("click", () => {
        const subject = card.dataset.subject;
        const data = read();

        data.subject = subject;
        save(data);

        if (subject !== "Mathematics") {
          toast(
            subject +
            " diagnostic is coming next. Mathematics is available now."
          );
          return;
        }

        location.href = "./diagnostics.html";
      });
    });
  }

  function initDiagnostic() {
    const data = read();
    const subject = data.subject || "Mathematics";

    if (subject !== "Mathematics") {
      $("#quiz-area").classList.add("hidden");
      $("#unsupported-subject").classList.remove("hidden");
      return;
    }

    let stats = {};
    let queue = [];
    let index = 0;
    let current = null;
    let answered = false;

    Object.keys(lessonInfo).forEach(k => {
      stats[k] = {
        correct: 0,
        total: 0
      };
    });

    queue = questions
      .slice(0, 6)
      .map(q => ({
        ...q,
        stage: "baseline"
      }));

    $("#next-question").addEventListener("click", () => {
      if (!answered) return;

      index++;

      if (index >= queue.length) {
        finish();
        return;
      }

      render();
    });

    function render() {
      current = queue[index];
      answered = false;

      $("#question-count").textContent =
        `QUESTION ${index + 1} OF 12`;

      $("#difficulty-label").textContent =
        current.stage === "baseline"
          ? "APPLICATION"
          : current.stage === "advanced"
          ? "CHALLENGE"
          : "FOUNDATION";

      $("#progress-fill").style.width =
        (index / 12 * 100) + "%";

      $("#question-topic").textContent = current.topic;

      $("#question-text").textContent =
        current.stage === "foundation"
          ? current.easyQ
          : current.q;

      const opts =
        current.stage === "foundation"
          ? current.easyOptions
          : current.options;

      const area = $("#answer-options");
      area.innerHTML = "";

      opts.forEach((option, i) => {
        const b = document.createElement("button");

        b.className = "answer-option";
        b.textContent = option;

        b.addEventListener("click", () => {
          choose(i, b);
        });

        area.appendChild(b);
      });

      $("#answer-feedback").textContent = "";
      $("#answer-feedback").className = "answer-feedback";

      $("#next-question").disabled = true;
      $("#next-question").textContent = "Continue →";

      $("#question-hint").textContent =
        "Choose the best answer.";

      setMascot("is-thinking");
    }

    function choose(choice, button) {
      if (answered) return;

      answered = true;

      const isFoundation =
        current.stage === "foundation";

      const correct =
        isFoundation ? current.easyA : current.a;

      const explanation =
        isFoundation ? current.easyWhy : current.why;

      const all = [
        ...document.querySelectorAll(".answer-option")
      ];

      all.forEach((b, i) => {
        b.disabled = true;

        if (i === correct) {
          b.classList.add("correct-option");
        }

        if (i === choice && i !== correct) {
          b.classList.add("wrong-option");
        }
      });

      const good = choice === correct;

      stats[current.skill].total++;

      if (good) {
        stats[current.skill].correct++;
      }

      const feedback = $("#answer-feedback");

      feedback.classList.add(good ? "good" : "bad");

      feedback.textContent =
        (good ? "Correct. " : "Not quite. ") +
        explanation;

      $("#next-question").disabled = false;

      $("#next-question").textContent =
        index === 11
          ? "See my results →"
          : "Continue →";

      $("#question-hint").textContent =
        good
          ? "Nice work."
          : "Use the explanation to learn from this one.";

      setMascot(good ? "is-correct" : "is-wrong");

      if (current.stage === "baseline") {
        const follow = questions.find(q =>
          q.skill === current.skill &&
          q.level === "followup"
        );

        if (follow) {
          const copy = {
            ...follow,
            stage: good ? "advanced" : "foundation"
          };

          queue.push(copy);
        }
      }

      if (index === 11) {
        $("#progress-fill").style.width = "100%";
      }
    }

    function finish() {
      const result = {
        subject: "Mathematics",
        stats,
        score: Object.values(stats).reduce(
          (s, x) => s + x.correct, 0
        ),
        total: Object.values(stats).reduce(
          (s, x) => s + x.total, 0
        ),
        finishedAt: Date.now()
      };

      const d = read();
      d.result = result;

      save(d);

      location.href = "./results.html";
    }

    render();
  }

  function initResults() {
    const data = read();
    const r = data.result;

    if (!r) {
      $("#result-intro").textContent =
        "You haven't completed a diagnostic yet. Start one to create your learning snapshot.";

      $("#skill-breakdown").innerHTML = "";

      $("#lesson-links").innerHTML =
        '<a class="button primary" href="./diagnostic.html">Start diagnostic →</a>';

      return;
    }

    $("#score-value").textContent =
      r.score + "/" + r.total;

    $("#score-detail").textContent =
      Math.round(r.score / r.total * 100) + "% correct";

    const breakdown = $("#skill-breakdown");
    const links = $("#lesson-links");

    breakdown.innerHTML = "";
    links.innerHTML = "";

    Object.entries(lessonInfo).forEach(([id, info]) => {
      const s = r.stats[id];

      if (!s || !s.total) return;

      const pct = Math.round(
        s.correct / s.total * 100
      );

      const weak = s.correct < s.total;

      const row = document.createElement("div");
      row.className = "skill-row";

      row.innerHTML = `
        <div class="skill-row-top">
          <strong>${info.title}</strong>
          <span>${s.correct}/${s.total} correct</span>
        </div>
        <div class="skill-bar">
          <i style="width:${pct}%"></i>
        </div>
        <small>
          ${weak ? "Worth revisiting" : "Strong in this short check-in"}
        </small>
      `;

      breakdown.appendChild(row);

      if (weak) {
        const a = document.createElement("a");

        a.className = "lesson-link " + info.color;
        a.href = "./lessons/" + info.slug + ".html";

        a.innerHTML = `
          <span class="lesson-link-icon">✦</span>
          <span>
            <strong>${info.title}</strong>
            <small>${info.desc}</small>
          </span>
          <b>↗</b>
        `;

        links.appendChild(a);
      }
    });

    if (!links.children.length) {
      links.innerHTML = `
        <div class="all-clear">
          <strong>All six topic groups were correct.</strong>
          <p>
            Great result on this short sample.
            You can still explore the lessons or retake
            the diagnostic later.
          </p>
        </div>
      `;
    }

    const retake = $("#retake-diagnostic");

    if (retake) {
      retake.addEventListener("click", () => {
        location.href = "./diagnostic.html";
      });
    }
  }

  function initLesson() {
    const id = document.body.dataset.lesson;
    const info = lessonInfo[id];

    if (!info) return;

    const data = lessonContent[id];

    $("#lesson-eyebrow").textContent =
      "MATHEMATICS · LEARNING GUIDE";

    $("#lesson-title").textContent = info.title;
    $("#lesson-intro").textContent = info.desc;

    const root = $("#lesson-content");
    root.innerHTML = "";

    data.sections.forEach(section => {
      const article = document.createElement("section");
      article.className = "article-section";

      const h = document.createElement("h2");
      h.textContent = section.title;

      article.appendChild(h);

      section.paragraphs.forEach(p => {
        const el = document.createElement("p");
        el.textContent = p;
        article.appendChild(el);
      });

      if (section.example) {
        const ex = document.createElement("div");
        ex.className = "worked-example";

        const label = document.createElement("span");
        label.textContent = "WORKED EXAMPLE";

        const body = document.createElement("p");
        body.textContent = section.example;

        ex.append(label, body);
        article.appendChild(ex);
      }

      if (section.rule) {
        const rule = document.createElement("div");
        rule.className = "rule-box";
        rule.textContent = section.rule;

        article.appendChild(rule);
      }

      root.appendChild(article);
    });

    const practice = $("#lesson-practice");

    practice.querySelector("p").textContent =
      data.practice.q;

    const reveal = $("#reveal-answer");

    reveal.addEventListener("click", () => {
      const ans = $("#practice-answer");

      ans.textContent = data.practice.a;
      ans.classList.toggle("hidden");

      reveal.textContent =
        ans.classList.contains("hidden")
          ? "Show explanation"
          : "Hide explanation";
    });

    $("#lesson-back").href = "../results.html";
  }

  const lessonContent = {
    numbers: {
      sections: [
        {
          title: "1. Rational numbers",
          paragraphs: [
            "A rational number can be written as a fraction a/b, where a and b are integers and b is not zero. Integers, terminating decimals and recurring decimals are rational numbers.",
            "When adding or subtracting fractions, use a common denominator. When multiplying fractions, multiply the numerators and denominators. When dividing, multiply by the reciprocal of the second fraction."
          ],
          example: "−3/4 + 5/6 = −9/12 + 10/12 = 1/12."
        },
        {
          title: "2. Real numbers and the number line",
          paragraphs: [
            "The real numbers include rational numbers and irrational numbers. An irrational number cannot be written as a ratio of two integers; √2 and π are familiar examples.",
            "A number farther to the right on a number line is greater. For positive numbers, comparing square roots can often be done by comparing the numbers inside the roots."
          ],
          example: "Because 5 < 6, √5 < √6. Their approximate values are 2.236 and 2.449."
        },
        {
          title: "3. Simplifying square roots",
          paragraphs: [
            "Look for the largest perfect-square factor inside the radical. Take its square root outside and leave the remaining factor inside.",
            "Only like radicals can be added or subtracted directly. For example, 2√3 and 5√3 are like radicals, but √2 and √3 are not."
          ],
          example: "√48 = √(16 × 3) = 4√3.",
          rule: "√(a × b) = √a × √b, when a and b are non-negative."
        },
        {
          title: "4. Powers and negative exponents",
          paragraphs: [
            "A negative exponent means take the reciprocal of the corresponding positive power. It does not mean the value itself is negative.",
            "Scientific notation writes a number as a × 10ⁿ, where 1 ≤ a < 10."
          ],
          example: "2⁻³ = 1/2³ = 1/8."
        }
      ],
      practice: {
        q: "Simplify √75.",
        a: "√75 = √(25 × 3) = 5√3. We take the perfect-square factor, 25, outside the radical."
      }
    },

    algebra: {
      sections: [
             {
          title: "1. Understanding polynomials",
          paragraphs: [
            "A polynomial is an expression containing variables, coefficients and non-negative integer powers.",
            "Like terms have the same variable raised to the same power."
          ],
          example: "3x² + 5x² = 8x²."
        },
        {
          title: "2. Factorisation",
          paragraphs: [
            "Factorisation rewrites an expression as a product of simpler expressions."
          ],
          example: "x² + 7x + 12 = (x + 3)(x + 4)."
        }
      ],
      practice: {
        q: "Factorise x² + 5x + 6.",
        a: "Find two numbers that multiply to 6 and add to 5: 2 and 3. The answer is (x + 2)(x + 3)."
      }
    },

    equations: {
      sections: [],
      practice: { q: "Solve 2x = 10.", a: "Divide both sides by 2. x = 5." }
    },

    geometry: {
      sections: [],
      practice: { q: "Find the area of a 4 cm by 5 cm rectangle.", a: "4 × 5 = 20 cm²." }
    },

    functions: {
      sections: [],
      practice: { q: "Find f(2) if f(x) = 3x.", a: "Substitute 2: f(2) = 3 × 2 = 6." }
    },

    probability: {
      sections: [],
      practice: { q: "What is the probability of heads on a fair coin?", a: "There are two equally likely outcomes, so the probability is 1/2." }
    }
  };

  initTheme();

  const page = document.body.dataset.page;

  if (page === "home") initHome();
  if (page === "diagnostic") initDiagnostic();
  if (page === "results") initResults();
  if (page === "lesson") initLesson();

})();   
