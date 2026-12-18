
(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const STORE = "edubridge-edu-ai-v1";
  const THEME = "edubridge-theme";

  const lessonInfo = {
    numbers: {title:"Rational and real numbers",slug:"rational-numbers",desc:"Fractions, roots, powers and the number system.",color:"violet"},
    algebra: {title:"Polynomials and factorisation",slug:"polynomials",desc:"Working with algebraic expressions and their structure.",color:"blue"},
    equations: {title:"Equations and inequalities",slug:"equations",desc:"Solving expressions while keeping both sides balanced.",color:"pink"},
    geometry: {title:"Geometry and measurement",slug:"geometry",desc:"Shapes, angle relationships, area, volume and Pythagoras.",color:"green"},
    functions: {title:"Coordinate geometry and functions",slug:"functions",desc:"Coordinates, rules, graphs and transformations.",color:"orange"},
    probability: {title:"Statistics and probability",slug:"statistics-probability",desc:"Averages, data displays and chance.",color:"cyan"}
  };

  const questions = [
    {id:"n1",skill:"numbers",level:"application",topic:"Rational and real numbers",q:"Simplify √48.",options:["4√3","3√4","6√2","8√3"],a:0,why:"√48 = √(16 × 3) = 4√3."},
    {id:"a1",skill:"algebra",level:"application",topic:"Polynomials and factorisation",q:"Expand (2x − 3)(x + 4).",options:["2x² + 5x − 12","2x² + 8x − 12","2x² − 5x + 12","2x² + 11x − 12"],a:0,why:"Multiply each term: 2x² + 8x − 3x − 12 = 2x² + 5x − 12."},
    {id:"e1",skill:"equations",level:"application",topic:"Equations and inequalities",q:"Solve: 3(2x − 1) − 4 = x + 10.",options:["x = 3","x = 17/5","x = 5","x = 17"],a:1,why:"Expand: 6x − 7 = x + 10, so 5x = 17 and x = 17/5."},
    {id:"g1",skill:"geometry",level:"application",topic:"Geometry and measurement",q:"A right triangle has shorter sides 6 cm and 8 cm. What is its hypotenuse?",options:["9 cm","10 cm","12 cm","14 cm"],a:1,why:"By Pythagoras, c² = 36 + 64 = 100, so c = 10 cm."},
    {id:"f1",skill:"functions",level:"application",topic:"Coordinate geometry and functions",q:"A straight line passes through (0, 4) and (2, 0). Which equation matches it?",options:["y = 2x + 4","y = −2x + 4","y = −x + 2","y = 4x − 2"],a:1,why:"The slope is −2 and the y-intercept is 4, so y = −2x + 4."},
    {id:"p1",skill:"probability",level:"application",topic:"Statistics and probability",q:"A bag has 3 red, 2 blue and 1 green counter. What is the probability of not choosing blue?",options:["1/3","1/2","2/3","5/6"],a:2,why:"Four of the six counters are not blue. The probability is 4/6 = 2/3."},

    {id:"n2",skill:"numbers",level:"followup",topic:"Rational and real numbers",q:"Which statement is true?",options:["√5 > 2.3","√5 < 2.3 < √6","√6 < 2.3","√5 = 2.3"],a:1,why:"√5 is about 2.236 and √6 is about 2.449, so 2.3 lies between them.",easyQ:"Calculate −3/4 + 5/6.",easyOptions:["1/12","−1/12","1/2","−19/12"],easyA:0,easyWhy:"Use denominator 12: −9/12 + 10/12 = 1/12."},
    {id:"a2",skill:"algebra",level:"followup",topic:"Polynomials and factorisation",q:"Factorise x² + 7x + 12.",options:["(x + 3)(x + 4)","(x + 2)(x + 6)","(x − 3)(x − 4)","(x + 1)(x + 12)"],a:0,why:"3 and 4 multiply to 12 and add to 7.",easyQ:"Simplify 5a + 3a − 2a.",easyOptions:["6a","10a","8a","a"],easyA:0,easyWhy:"Combine like terms: 5 + 3 − 2 = 6. The result is 6a."},
    {id:"e2",skill:"equations",level:"followup",topic:"Equations and inequalities",q:"Solve the inequality: 2(3x − 4) > 4x + 6.",options:["x > 7","x < 7","x > −7","x < −7"],a:0,why:"6x − 8 > 4x + 6, so 2x > 14 and x > 7.",easyQ:"Solve 4x − 7 = 13.",easyOptions:["x = 4","x = 5","x = 6","x = 7"],easyA:1,easyWhy:"Add 7 to both sides, then divide by 4: x = 5."},
    {id:"g2",skill:"geometry",level:"followup",topic:"Geometry and measurement",q:"A cylinder has radius 3 cm and height 5 cm. What is its volume?",options:["15π cm³","30π cm³","45π cm³","90π cm³"],a:2,why:"V = πr²h = π × 9 × 5 = 45π cm³.",easyQ:"A rectangle is 7 cm long and 4 cm wide. What is its area?",easyOptions:["11 cm²","22 cm²","28 cm²","32 cm²"],easyA:2,easyWhy:"Area = length × width = 7 × 4 = 28 cm²."},
    {id:"f2",skill:"functions",level:"followup",topic:"Coordinate geometry and functions",q:"For f(x) = 3x − 2, what is f(4)?",options:["8","10","12","14"],a:1,why:"f(4) = 3(4) − 2 = 10.",easyQ:"What is the horizontal coordinate of the point (−3, 5)?",easyOptions:["−3","5","3","−5"],easyA:0,easyWhy:"The first number in an ordered pair is the horizontal coordinate."},
    {id:"p2",skill:"probability",level:"followup",topic:"Statistics and probability",q:"Find the mean of 2, 4, 6 and 8.",options:["4","5","6","20"],a:1,why:"The total is 20. Divide by 4 to get a mean of 5.",easyQ:"A fair coin is tossed once. What is the probability of heads?",easyOptions:["0","1/4","1/2","1"],easyA:2,easyWhy:"There are two equally likely outcomes, so the probability is 1/2."}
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
      m.classList.remove("is-correct","is-wrong","is-thinking","is-celebrate");
      if (state) m.classList.add(state);
    });
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME);
    if (saved) document.documentElement.dataset.theme = saved;

    const btn = $("[data-theme-toggle]");
    if (!btn) return;

    const update = () => {
      const light = document.documentElement.dataset.theme === "light";
      btn.innerHTML = (light ? "☾" : "☼") +
        " <span>" + (light ? "Dark mode" : "Light mode") + "</span>";
    };

    update();

    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      localStorage.setItem(THEME, next);
      update();
    });
  }

  function toast(msg) {
    const t = $("[data-toast]");
    if (!t) return;

    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2400);
  }

  function initHome() {
    document.querySelectorAll("[data-subject]").forEach(card => {
      card.addEventListener("click", () => {
        const subject = card.dataset.subject;
        const data = read();

        data.subject = subject;
        save(data);

        if (subject !== "Mathematics") {
          toast(subject + " diagnostic is coming next. Mathematics is available now.");
          return;
        }

        location.href = "./diagnostic.html";
      });
    });
  }

  function initDiagnostic() {
    const data = read();
    const subject = data.subject || "Mathematics";

    const quizArea = $("#quiz-area");
    const unsupported = $("#unsupported-subject");

    if (subject !== "Mathematics") {
      if (quizArea) quizArea.classList.add("hidden");
      if (unsupported) unsupported.classList.remove("hidden");
      return;
    }

    const nextButton = $("#next-question");
    const required = [
      "#question-count",
      "#difficulty-label",
      "#progress-fill",
      "#question-topic",
      "#question-text",
      "#answer-options",
      "#answer-feedback",
      "#question-hint",
      "#next-question"
    ];

    if (!required.every(selector => $(selector))) {
      console.error("Diagnostic page is missing required HTML elements.");
      return;
    }

    let stats = {};
    let queue = [];
    let index = 0;
    let current = null;
    let answered = false;

    Object.keys(lessonInfo).forEach(key => {
      stats[key] = {correct:0,total:0};
    });

    // Start with one question for each topic.
    queue = questions.slice(0, 6).map(q => ({
      ...q,
      stage: "baseline"
    }));

    function updateProgress() {
      $("#progress-fill").style.width =
        Math.min(100, (index / 12) * 100) + "%";
    }

    function render() {
      current = queue[index];
      if (!current) {
        finish();
        return;
      }

      answered = false;

      $("#question-count").textContent =
        `QUESTION ${index + 1} OF ${queue.length}`;

      $("#difficulty-label").textContent =
        current.stage === "baseline" ? "APPLICATION" :
        current.stage === "advanced" ? "CHALLENGE" : "FOUNDATION";

      updateProgress();

      $("#question-topic").textContent = current.topic;

      $("#question-text").textContent =
        current.stage === "foundation" ? current.easyQ : current.q;

      const options = current.stage === "foundation"
        ? current.easyOptions
        : current.options;

      const area = $("#answer-options");
      area.innerHTML = "";

      options.forEach((option, i) => {
        const button = document.createElement("button");
        button.className = "answer-option";
        button.textContent = option;
        button.addEventListener("click", () => choose(i));
        area.appendChild(button);
      });

      $("#answer-feedback").textContent = "";
      $("#answer-feedback").className = "answer-feedback";

      nextButton.disabled = true;
      nextButton.textContent = "Continue →";

      $("#question-hint").textContent = "Choose the best answer.";

      setMascot("is-thinking");
    }

    function choose(choice) {
      if (answered) return;

      answered = true;

      const foundation = current.stage === "foundation";
      const correct = foundation ? current.easyA : current.a;
      const explanation = foundation ? current.easyWhy : current.why;

      const options = [...document.querySelectorAll(".answer-option")];

      options.forEach((button, i) => {
        button.disabled = true;

        if (i === correct) {
          button.classList.add("correct-option");
        }

        if (i === choice && i !== correct) {
          button.classList.add("wrong-option");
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
        (good ? "Correct. " : "Not quite. ") + explanation;

      nextButton.disabled = false;
      nextButton.textContent =
        index === 11 ? "See my results →" : "Continue →";

      $("#question-hint").textContent =
        good ? "Nice work." : "Use the explanation to learn from this one.";

      setMascot(good ? "is-correct" : "is-wrong");

      // Add one adaptive follow-up for each baseline question.
      if (current.stage === "baseline") {
        const follow = questions.find(q => q.skill === current.skill && q.level === "followup");

        if (follow) {
          queue.push({
            ...follow,
            stage: good ? "advanced" : "foundation"
          });
        }
      }
    }

    function finish() {
      const total = Object.values(stats).reduce((sum, item) => sum + item.total, 0);
      const score = Object.values(stats).reduce((sum, item) => sum + item.correct, 0);

      const result = {
        subject: "Mathematics",
        stats,
        score,
        total,
        finishedAt: Date.now()
      };

      const saved = read();
      saved.result = result;
      save(saved);

      location.href = "./results.html";
    }

    nextButton.addEventListener("click", () => {
      if (!answered) return;

      index++;

      if (index >= queue.length) {
        finish();
        return;
      }

      render();
    });

    render();
  }

  function initResults() {
    const data = read();
    const result = data.result;

    const intro = $("#result-intro");
    const breakdown = $("#skill-breakdown");
    const links = $("#lesson-links");

    if (!result) {
      intro.textContent =
        "You haven't completed a diagnostic yet. Start one to create your learning snapshot.";

      breakdown.innerHTML = "";
      links.innerHTML =
        '<a class="button primary" href="./diagnostic.html">Start diagnostic →</a>';

      return;
    }

    const percentage = result.total > 0
      ? Math.round((result.score / result.total) * 100)
      : 0;

    $("#score-value").textContent = result.score + "/" + result.total;
    $("#score-detail").textContent = percentage + "% correct";

    breakdown.innerHTML = "";
    links.innerHTML = "";

    let weakCount = 0;

    Object.entries(lessonInfo).forEach(([id, info]) => {
      const skill = result.stats[id] || {correct:0,total:0};

      const pct = skill.total > 0
        ? Math.round((skill.correct / skill.total) * 100)
        : 0;

      const weak = skill.total === 0 || skill.correct < skill.total;

      const row = document.createElement("div");
      row.className = "skill-row";

      row.innerHTML = `
        <div class="skill-row-top">
          <strong>${info.title}</strong>
          <span>${skill.correct}/${skill.total} correct</span>
        </div>
        <div class="skill-bar">
          <i style="width:${pct}%"></i>
        </div>
        <small>${skill.total === 0 ? "Not assessed" :
          weak ? "Worth revisiting" : "Strong in this short check-in"}</small>
      `;

      breakdown.appendChild(row);

      if (weak) {
        weakCount++;

        const link = document.createElement("a");
        link.className = "lesson-link " + info.color;
        link.href = "./lessons/" + info.slug + ".html";

        link.innerHTML = `
          <span class="lesson-link-icon">✦</span>
          <span>
            <strong>${info.title}</strong>
            <small>${info.desc}</small>
          </span>
          <b>↗</b>
        `;

        links.appendChild(link);
      }
    });

    if (weakCount === 0) {
      links.innerHTML = `
        <div class="all-clear">
          <strong>All six topic groups were correct.</strong>
          <p>Great result on this short sample. You can still explore the lessons or retake the diagnostic later.</p>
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

    if (!info || !lessonContent[id]) {
      console.error("Lesson content not found:", id);
      return;
    }

    const data = lessonContent[id];

    $("#lesson-eyebrow").textContent = "MATHEMATICS · LEARNING GUIDE";
    $("#lesson-title").textContent = info.title;
    $("#lesson-intro").textContent = info.desc;

    const root = $("#lesson-content");
    root.innerHTML = "";

    data.sections.forEach(section => {
      const article = document.createElement("section");
      article.className = "article-section";

      const heading = document.createElement("h2");
      heading.textContent = section.title;
      article.appendChild(heading);

      section.paragraphs.forEach(paragraph => {
        const element = document.createElement("p");
        element.textContent = paragraph;
        article.appendChild(element);
      });

      if (section.example) {
        const example = document.createElement("div");
        example.className = "worked-example";

        const label = document.createElement("span");
        label.textContent = "WORKED EXAMPLE";

        const body = document.createElement("p");
        body.textContent = section.example;

        example.append(label, body);
        article.appendChild(example);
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

    if (practice) {
      practice.querySelector("p").textContent = data.practice.q;
    }

    const reveal = $("#reveal-answer");

    if (reveal) {
      reveal.addEventListener("click", () => {
        const answer = $("#practice-answer");

        answer.textContent = data.practice.a;
        answer.classList.toggle("hidden");

        reveal.textContent = answer.classList.contains("hidden")
          ? "Show explanation"
          : "Hide explanation";
      });
    }

    const back = $("#lesson-back");
    if (back) back.href = "../results.html";
  }

  const lessonContent = {
    numbers: {
      sections: [
        {
          title:"1. Rational numbers",
          paragraphs:[
            "A rational number can be written as a fraction a/b, where a and b are integers and b is not zero. Integers, terminating decimals and recurring decimals are rational numbers.",
            "When adding or subtracting fractions, use a common denominator. When multiplying fractions, multiply the numerators and denominators. When dividing, multiply by the reciprocal of the second fraction."
          ],
          example:"−3/4 + 5/6 = −9/12 + 10/12 = 1/12."
        },
        {
          title:"2. Real numbers and the number line",
          paragraphs:[
            "The real numbers include rational numbers and irrational numbers. An irrational number cannot be written as a ratio of two integers; √2 and π are familiar examples.",
            "A number farther to the right on a number line is greater. For positive numbers, comparing square roots can often be done by comparing the numbers inside the roots."
          ],
          example:"Because 5 < 6, √5 < √6. Their approximate values are 2.236 and 2.449."
        },
        {
          title:"3. Simplifying square roots",
          paragraphs:[
            "Look for the largest perfect-square factor inside the radical. Take its square root outside and leave the remaining factor inside.",
            "Only like radicals can be added or subtracted directly. For example, 2√3 and 5√3 are like radicals, but √2 and √3 are not."
          ],
          example:"√48 = √(16 × 3) = 4√3.",
          rule:"√(a × b) = √a × √b, when a and b are non-negative."
        },
        {
          title:"4. Powers and negative exponents",
          paragraphs:[
            "A negative exponent means take the reciprocal of the corresponding positive power. It does not mean the value itself is negative.",
            "Scientific notation writes a number as a × 10ⁿ, where 1 ≤ a < 10."
          ],
          example:"2⁻³ = 1/2³ = 1/8."
        }
      ],
      practice:{
        q:"Simplify √75.",
        a:"√75 = √(25 × 3) = 5√3. We take the perfect-square factor, 25, outside the radical."
      }
    },

    algebra: {
      sections: [
        {
          title:"1. What is a polynomial?",
          paragraphs:[
            "An algebraic expression can contain numbers, variables and operations. A term is separated from another term by + or − signs.",
            "Like terms have the same variable part with the same powers. Their coefficients can be combined; unlike terms cannot be combined."
          ],
          example:"5x + 3x − 2x = (5 + 3 − 2)x = 6x."
        },
        {
          title:"2. Expanding brackets",
          paragraphs:[
            "Use the distributive property: multiply the term outside the brackets by every term inside. Keep track of positive and negative signs."
          ],
          example:"3(2x − 5) = 6x − 15.",
          rule:"a(b + c) = ab + ac"
        },
        {
          title:"3. Multiplying two binomials",
          paragraphs:[
            "Multiply every term in the first bracket by every term in the second bracket, then collect like terms."
          ],
          example:"(x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10."
        },
        {
          title:"4. Factorisation",
          paragraphs:[
            "Factorisation reverses expansion. Find a common factor, or for a simple quadratic look for two numbers whose product is the constant term and whos
