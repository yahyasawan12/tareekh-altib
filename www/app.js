(function () {
  "use strict";

  // =========================================================================
  // 1. خريطة الكتاب الكاملة (5 فصول • 40 مبحثاً • 257 صفحة محتوى فعلي)
  // =========================================================================
  const BOOK_STRUCTURE = {
    totalPages: 257,
    chapters: [
      {
        id: "ch1",
        title: "الفصل الأول: الحضارات القديمة",
        pages: 56,
        sections: [
          { id: "ch1_intro", title: "مقدمة الفصل الأول", pages: 3 },
          { id: "ch1_s1", title: "1. بلاد ما بين النهرين", pages: 8 },
          { id: "ch1_s2", title: "2. قدماء المصريين", pages: 10 },
          { id: "ch1_s3", title: "3. قدماء الصينيين", pages: 7 },
          { id: "ch1_s4", title: "4. قدماء الهنود", pages: 4 },
          { id: "ch1_s5", title: "5. الطب عند الفرس", pages: 2 },
          { id: "ch1_s6", title: "6. اليونانيون (الإغريق)", pages: 8 },
          { id: "ch1_s7", title: "7. البطالمة في الإسكندرية", pages: 4 },
          { id: "ch1_s8", title: "8. العصر الروماني والبيزنطي", pages: 10 }
        ]
      },
      {
        id: "ch2",
        title: "الفصل الثاني: الحضارة العربية الإسلامية",
        pages: 66,
        sections: [
          { id: "ch2_s1", title: "1. الطب في عصر الجاهلية", pages: 4 },
          { id: "ch2_s2", title: "2. صدر الإسلام (النبوي والراشدي)", pages: 8 },
          { id: "ch2_s3", title: "3. الطب في العصر الأموي", pages: 9 },
          { id: "ch2_s4", title: "4. العصر العباسي والترجمة", pages: 8 },
          { id: "ch2_s5", title: "5. أعلام الطب العربي وموسوعاتهم", pages: 19 },
          { id: "ch2_s6", title: "6. أشهر بيمارستانات العصر العباسي", pages: 4 },
          { id: "ch2_s7", title: "7. التعليم والمدارس الطبية", pages: 7 },
          { id: "ch2_s8", title: "8. الأخلاقيات والآداب الطبية", pages: 2 },
          { id: "ch2_s9", title: "9. إسهامات العرب في العلوم الأساسية", pages: 5 }
        ]
      },
      {
        id: "ch3",
        title: "الفصل الثالث: أوروبا وأمريكا",
        pages: 35,
        sections: [
          { id: "ch3_s1", title: "1. أوروبا في العصور الوسطى", pages: 4 },
          { id: "ch3_s2", title: "2. حركة الترجمة من العربية", pages: 5 },
          { id: "ch3_s3", title: "3. المدارس والجامعات الأوروبية", pages: 5 },
          { id: "ch3_s4", title: "4. أوروبا في العصر الحديث", pages: 15 },
          { id: "ch3_s5", title: "5. تاريخ الطب في أمريكا", pages: 6 }
        ]
      },
      {
        id: "ch4",
        title: "الفصل الرابع: التخصصات الطبية الدقيقة",
        pages: 53,
        sections: [
          { id: "ch4_s1", title: "1. تطور طب الأسنان", pages: 8 },
          { id: "ch4_s2", title: "2. تطور الصيدلة", pages: 6 },
          { id: "ch4_s3", title: "3. تطور التشريح", pages: 4 },
          { id: "ch4_s4", title: "4. تطور الفيزيولوجيا", pages: 5 },
          { id: "ch4_s5", title: "5. أدوات الفحص الطبي", pages: 4 },
          { id: "ch4_s6", title: "6. تطور التخدير", pages: 4 },
          { id: "ch4_s7", title: "7. الجراحة وتخصصاتها", pages: 5 },
          { id: "ch4_s8", title: "8. الأمراض المناعية", pages: 2 },
          { id: "ch4_s9", title: "9. أمراض نقص الفيتامينات", pages: 4 },
          { id: "ch4_s10", title: "10. الزمر الدموية وأمراض الدم", pages: 3 },
          { id: "ch4_s11", title: "11. أمراض الغدد", pages: 2 },
          { id: "ch4_s12", title: "12. الأشعة التشخيصية والعلاجية", pages: 3 },
          { id: "ch4_s13", title: "13. المعالجة الكيميائية", pages: 3 }
        ]
      },
      {
        id: "ch5",
        title: "الفصل الخامس: التاريخ الحديث والمعاصر",
        pages: 47,
        sections: [
          { id: "ch5_s1", title: "1. الطب في القرن 16 عند العرب", pages: 4 },
          { id: "ch5_s2", title: "2. الطب في القرنين 17 و 18", pages: 5 },
          { id: "ch5_s3", title: "3. القرن 19 (الصحوة والمدارس)", pages: 25 },
          { id: "ch5_s4", title: "4. القرن 20 (دمشق وبغداد)", pages: 10 },
          { id: "ch5_s5", title: "5. المجلات والدوريات والخاتمة", pages: 3 }
        ]
      }
    ]
  };

  // تجميع كل الملفات المحمّلة من window.BOOK_CHUNKS
  const DATA = {
    pages: [],
    brainstorm: [],
    timeline: [],
    people: [],
    traps: [],
    flashcards: [],
    matchPairs: [],
    quizzes: []
  };

  function aggregateChunks() {
    const chunks = Array.isArray(window.BOOK_CHUNKS) ? window.BOOK_CHUNKS : [];
    chunks.forEach(c => {
      if (c.pages) DATA.pages.push(...c.pages);
      if (c.brainstorm) DATA.brainstorm.push(...c.brainstorm);
      if (c.timeline) DATA.timeline.push(...c.timeline);
      if (c.people) DATA.people.push(...c.people);
      if (c.traps) DATA.traps.push(...c.traps);
      if (c.flashcards) DATA.flashcards.push(...c.flashcards);
      if (c.matchPairs) DATA.matchPairs.push(...c.matchPairs);
      if (c.quizzes) DATA.quizzes.push(...c.quizzes);
    });
    DATA.pages.forEach((p, idx) => { p.pageNum = idx + 1; });
  }

  // =========================================================================
  // 2. حالة التطبيق وحفظ التقدّم
  // =========================================================================
  const STORE_KEY = "tareekh_altib_v3";
  const THEMES = [{ id: "paper", label: "ورقي" }, { id: "light", label: "أبيض" }, { id: "dark", label: "ليلي" }];
  const FONTS = ["sm", "md", "lg"];

  let state = {
    theme: "paper",
    font: "md",
    layout: "spread",
    mode: "read",
    examTab: "brainstorm",
    chapterFilter: "all",
    pageIndex: 0,
    blur: { date: false, person: false, term: false, first: false },
    status: {},
    quiz: {}
  };

  // حالة البطاقات والمطابقة في الذاكرة
  let flashQueue = [];
  let flashFlipped = false;
  let matchState = { pairs: [], leftOrder: [], rightOrder: [], selLeft: null, matched: new Set(), wrongLeft: null, wrongRight: null };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        state = Object.assign({}, state, p, { blur: Object.assign({}, state.blur, p.blur || {}) });
      }
    } catch (e) {}
  }

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.style.opacity = "1";
    clearTimeout(window._tt);
    window._tt = setTimeout(() => { el.style.opacity = "0"; }, 2000);
  }

  function stripHtml(html) {
    return String(html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  }

  // =========================================================================
  // 3. حساب النسب المئوية بسلاسة
  // =========================================================================
  function getSectionPct(secId) {
    const blocks = DATA.pages.filter(p => p.sectionId === secId).flatMap(p => p.blocks || []);
    if (!blocks.length) return 0;
    const done = blocks.filter(b => state.status[b.id] === "done").length;
    return Math.round((done / blocks.length) * 100);
  }

  function getChapterPct(chId) {
    const ch = BOOK_STRUCTURE.chapters.find(c => c.id === chId);
    if (!ch) return 0;
    let earned = 0;
    ch.sections.forEach(s => { earned += s.pages * (getSectionPct(s.id) / 100); });
    return Math.round((earned / ch.pages) * 100);
  }

  function updateProgress() {
    let totalEarned = 0;
    BOOK_STRUCTURE.chapters.forEach(ch => {
      ch.sections.forEach(s => { totalEarned += s.pages * (getSectionPct(s.id) / 100); });
    });
    const bookPct = Math.round((totalEarned / BOOK_STRUCTURE.totalPages) * 100);
    const curPage = DATA.pages[state.pageIndex];
    const curChId = curPage ? curPage.chapterId : "ch1";
    const chPct = getChapterPct(curChId);
    const revCount = Object.values(state.status).filter(v => v === "review").length;

    document.getElementById("bookPctLabel").textContent = bookPct + "%";
    document.getElementById("bookPctFill").style.width = bookPct + "%";
    document.getElementById("curChPctLabel").textContent = chPct + "%";
    document.getElementById("curChPctFill").style.width = chPct + "%";
    document.getElementById("reviewCountLabel").textContent = revCount;
  }

  // =========================================================================
  // 4. عرض صفحات الكتاب (صفحتان أفقي / صفحة واحدة + سحب باللمس)
  // =========================================================================
  function isWideSpread() {
    return state.layout === "spread" && window.innerWidth >= 900;
  }

  function renderPageHtml(page, sideCls) {
    const blocksHtml = (page.blocks || []).map(b => {
      const st = state.status[b.id] || "";
      const rib = b.ribbon === "blue" ? "ribbon-blue" : (b.ribbon === "green" ? "ribbon-green" : "ribbon-rose");
      const listCls = b.ribbon === "blue" ? "blue" : (b.ribbon === "green" ? "green" : "");

      const bullets = b.bullets ? `<ul class="nb-list ${listCls}">${b.bullets.map(x => `<li>${x}</li>`).join("")}</ul>` : "";
      const table = b.table ? `
        <div class="nb-table-wrap"><table class="nb-table">
          <thead><tr>${b.table.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>
          <tbody>${b.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
        </table></div>` : "";
      const note = b.note ? `<div class="nb-note"><strong>شكل / ملاحظة: </strong>${b.note}</div>` : "";
      const tip = b.tip ? `<div class="nb-tip"><strong>لتسهيل الحفظ: </strong>${b.tip}</div>` : "";
      const link = b.link ? `<div class="nb-link"><strong>ربط الأفكار: </strong>${b.link}</div>` : "";

      return `
        <section>
          <div class="ribbon ${rib}">
            <span>${b.title}</span>
            <div class="ribbon-actions">
              <button data-bstat="${b.id}" data-val="done" class="stat-btn ${st === 'done' ? 'active-done' : ''}" title="تم الحفظ">✓</button>
              <button data-bstat="${b.id}" data-val="review" class="stat-btn ${st === 'review' ? 'active-review' : ''}" title="للمراجعة">★</button>
            </div>
          </div>
          ${bullets}${table}${note}${tip}${link}
        </section>`;
    }).join("");

    return `
      <article class="book-page ${sideCls}">
        <div>
          <div class="page-header">
            <strong>${page.headerTitle || "تاريخ الطب"}</strong>
            <svg width="76" height="14" viewBox="0 0 90 16" fill="none"><path d="M0 8 H26 L32 2 L37 14 L42 5 L46 8 H90" stroke="var(--ecg-color)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span>${page.bookRef || ""}</span>
          </div>
          ${blocksHtml}
        </div>
        <div class="page-footer">
          <span>تاريخ الطب • السنة التحضيرية</span>
          <span class="page-badge">${page.pageNum}</span>
        </div>
      </article>`;
  }

  function renderReader() {
    const container = document.getElementById("bookSpreadContainer");
    if (!DATA.pages.length) {
      container.innerHTML = `<div class="book-page"><p style="text-align:center;padding:3rem 1rem;">لم تُضف ملفات الفصول بعد داخل مجلد <strong>www/data/</strong>.</p></div>`;
      document.getElementById("spreadIndicator").textContent = "0 / 0";
      document.getElementById("prevSpreadBtn").disabled = true;
      document.getElementById("nextSpreadBtn").disabled = true;
      return;
    }

    if (state.pageIndex >= DATA.pages.length) state.pageIndex = 0;
    const spread = isWideSpread();

    if (spread) {
      const start = state.pageIndex % 2 === 0 ? state.pageIndex : state.pageIndex - 1;
      state.pageIndex = Math.max(0, start);
      const pRight = DATA.pages[state.pageIndex];
      const pLeft = DATA.pages[state.pageIndex + 1];
      container.innerHTML =
        (pRight ? renderPageHtml(pRight, "book-page-right") : "") +
        (pLeft ? renderPageHtml(pLeft, "book-page-left") : `<div class="book-page book-page-left" style="align-items:center;justify-content:center;"><span class="muted">نهاية المحتوى المضاف حالياً</span></div>`);
      document.getElementById("spreadIndicator").textContent = `صفحة ${pRight.pageNum}${pLeft ? " – " + pLeft.pageNum : ""} من ${DATA.pages.length}`;
      document.getElementById("prevSpreadBtn").disabled = state.pageIndex <= 0;
      document.getElementById("nextSpreadBtn").disabled = state.pageIndex + 2 >= DATA.pages.length;
    } else {
      const page = DATA.pages[state.pageIndex];
      container.innerHTML = renderPageHtml(page, "");
      document.getElementById("spreadIndicator").textContent = `صفحة ${page.pageNum} من ${DATA.pages.length}`;
      document.getElementById("prevSpreadBtn").disabled = state.pageIndex <= 0;
      document.getElementById("nextSpreadBtn").disabled = state.pageIndex + 1 >= DATA.pages.length;
    }

    container.querySelectorAll("[data-bstat]").forEach(btn => {
      btn.addEventListener("click", () => {
        const bid = btn.getAttribute("data-bstat");
        const val = btn.getAttribute("data-val");
        state.status[bid] = state.status[bid] === val ? "" : val;
        saveState();
        renderReader();
        renderDrawer();
        updateProgress();
      });
    });

    container.querySelectorAll(".hl").forEach(el => {
      el.addEventListener("click", () => el.classList.toggle("revealed"));
    });

    updateProgress();
  }

  function flipPage(dir) {
    if (!DATA.pages.length) return;
    const step = isWideSpread() ? 2 : 1;
    if (dir === "next" && state.pageIndex + step < DATA.pages.length) {
      state.pageIndex += step;
      saveState();
      renderReader();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (dir === "prev" && state.pageIndex > 0) {
      state.pageIndex = Math.max(0, state.pageIndex - step);
      saveState();
      renderReader();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // =========================================================================
  // 5. الفهرس الجانبي والبحث الفوري
  // =========================================================================
  function renderDrawer() {
    const box = document.getElementById("drawerChapters");
    box.innerHTML = BOOK_STRUCTURE.chapters.map(ch => {
      const chWeight = ((ch.pages / BOOK_STRUCTURE.totalPages) * 100).toFixed(0);
      const secs = ch.sections.map(s => {
        const firstIdx = DATA.pages.findIndex(p => p.sectionId === s.id);
        const ready = firstIdx !== -1;
        const pct = ready ? getSectionPct(s.id) : null;
        const secW = ((s.pages / BOOK_STRUCTURE.totalPages) * 100).toFixed(1);
        return `
          <button class="sec-btn ${ready ? '' : 'pending'}" data-go-page="${firstIdx}">
            <span>${s.title}</span>
            <span>${ready ? pct + "%" : secW + "%"}</span>
          </button>`;
      }).join("");
      return `
        <div class="ch-group">
          <div class="ch-head"><span>${ch.title}</span><span>${chWeight}%</span></div>
          ${secs}
        </div>`;
    }).join("");

    box.querySelectorAll("[data-go-page]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-go-page"));
        if (idx < 0) { toast("سيتم إضافة هذا المبحث قريباً"); return; }
        state.pageIndex = idx;
        state.mode = "read";
        saveState();
        applyUI();
        renderReader();
        closeDrawer();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    updateProgress();
  }

  function runGlobalSearch(q) {
    const resBox = document.getElementById("globalSearchResults");
    const term = q.trim();
    if (term.length < 2) {
      resBox.innerHTML = `<p class="muted" style="text-align:center;padding:1.2rem;">اكتب حرفين على الأقل للبحث في كل صفحات الكتاب المضافة.</p>`;
      return;
    }
    const matches = [];
    DATA.pages.forEach((p, idx) => {
      (p.blocks || []).forEach(b => {
        const full = stripHtml(b.title + " " + (b.bullets || []).join(" ") + " " + (b.note || "") + " " + (b.tip || "") + " " + (b.link || "") + " " + (b.table ? b.table.rows.flat().join(" ") : ""));
        const pos = full.indexOf(term);
        if (pos !== -1) {
          const start = Math.max(0, pos - 38);
          const end = Math.min(full.length, pos + term.length + 65);
          const snippet = (start > 0 ? "..." : "") + full.slice(start, end) + (end < full.length ? "..." : "");
          matches.push({ idx, pageNum: p.pageNum, header: p.headerTitle, title: b.title, snippet });
        }
      });
    });

    if (!matches.length) {
      resBox.innerHTML = `<p class="muted" style="text-align:center;padding:1.2rem;">لا توجد نتائج لـ «${term}».</p>`;
      return;
    }
    resBox.innerHTML = matches.slice(0, 40).map(m => `
      <button class="search-item" data-search-go="${m.idx}">
        <div class="search-meta">صفحة ${m.pageNum} • ${m.header} — ${m.title}</div>
        <div class="search-snippet">${m.snippet}</div>
      </button>`).join("");

    resBox.querySelectorAll("[data-search-go]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.pageIndex = Number(btn.getAttribute("data-search-go"));
        state.mode = "read";
        saveState();
        document.getElementById("searchModal").classList.add("hidden");
        applyUI();
        renderReader();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  // =========================================================================
  // 6. واجهة أسبوع المادة وأدوات الحفظ (بفلتر فصل محدد أو كل الفصول)
  // =========================================================================
  function filterByChapter(arr) {
    if (state.chapterFilter === "all") return arr;
    return arr.filter(x => x.chapterId === state.chapterFilter);
  }

  function populateChapterFilter() {
    const sel = document.getElementById("chapterFilterSelect");
    const loadedChapters = new Set(DATA.pages.map(p => p.chapterId));
    let html = `<option value="all">كل الفصول المضافة</option>`;
    BOOK_STRUCTURE.chapters.forEach(ch => {
      if (loadedChapters.has(ch.id)) {
        html += `<option value="${ch.id}">${ch.title}</option>`;
      }
    });
    sel.innerHTML = html;
    sel.value = state.chapterFilter;
  }

  function initFlashcards() {
    flashQueue = filterByChapter(DATA.flashcards).slice();
    flashFlipped = false;
  }

  function initMatchGame() {
    const all = filterByChapter(DATA.matchPairs);
    const sample = all.slice().sort(() => Math.random() - 0.5).slice(0, 6);
    matchState = {
      pairs: sample,
      leftOrder: sample.map((p, i) => ({ i, text: p.left })).sort(() => Math.random() - 0.5),
      rightOrder: sample.map((p, i) => ({ i, text: p.right })).sort(() => Math.random() - 0.5),
      selLeft: null,
      matched: new Set(),
      wrongLeft: null,
      wrongRight: null
    };
  }

  function renderExamView() {
    document.querySelectorAll(".etab-btn").forEach(b => {
      b.classList.toggle("active", b.getAttribute("data-etab") === state.examTab);
    });
    const body = document.getElementById("examTabBody");

    if (state.examTab === "brainstorm") {
      const items = filterByChapter(DATA.brainstorm);
      body.innerHTML = items.length ? items.map(it => `
        <div class="ribbon ${it.ribbon === 'blue' ? 'ribbon-blue' : 'ribbon-rose'}">${it.title}</div>
        <ul class="nb-list">${it.points.map(p => `<li>${p}</li>`).join("")}</ul>
      `).join("") : `<p class="muted" style="text-align:center;padding:2rem;">لا يوجد عصف ذهني لهذا الفصل بعد.</p>`;
    }

    else if (state.examTab === "timeline") {
      const items = filterByChapter(DATA.timeline);
      body.innerHTML = items.length ? `
        <div class="nb-table-wrap"><table class="nb-table">
          <thead><tr><th>التاريخ / الرقم</th><th>الحدث أو المعلومة</th></tr></thead>
          <tbody>${items.map(t => `<tr><td class="hl-date" style="font-weight:800;white-space:nowrap;">${t.date}</td><td>${t.text}</td></tr>`).join("")}</tbody>
        </table></div>` : `<p class="muted" style="text-align:center;padding:2rem;">لا توجد تواريخ لهذا الفصل بعد.</p>`;
    }

    else if (state.examTab === "people") {
      const items = filterByChapter(DATA.people);
      body.innerHTML = `
        <input id="pFilterInput" type="search" placeholder="ابحث عن عالم أو كتاب..." style="width:100%;max-width:300px;margin-bottom:0.7rem;padding:0.4rem 0.7rem;border-radius:0.55rem;border:1px solid var(--border-soft);background:transparent;color:var(--text-main);font-family:inherit;" />
        <div class="nb-table-wrap"><table class="nb-table">
          <thead><tr><th>العالم / الشخصية</th><th>الأعمال والإنجازات والكتب</th></tr></thead>
          <tbody id="pTbody"></tbody>
        </table></div>`;
      const draw = (q = "") => {
        const list = items.filter(x => (x.name + " " + x.info).includes(q.trim()));
        document.getElementById("pTbody").innerHTML = list.map(x => `<tr><td class="hl-person" style="font-weight:800;">${x.name}</td><td>${x.info}</td></tr>`).join("") || `<tr><td colspan="2" class="muted" style="text-align:center;">لا توجد نتائج</td></tr>`;
      };
      draw();
      document.getElementById("pFilterInput").addEventListener("input", e => draw(e.target.value));
    }

    else if (state.examTab === "traps") {
      const items = filterByChapter(DATA.traps);
      body.innerHTML = items.length ? items.map(t => `
        <div class="nb-tip"><strong>${t.title}: </strong>${t.text}</div>
      `).join("") : `<p class="muted" style="text-align:center;padding:2rem;">لا توجد متشابهات مضافة لهذا الفصل بعد.</p>`;
    }

    else if (state.examTab === "flashcards") {
      if (!flashQueue.length) {
        body.innerHTML = `
          <div class="flash-stage">
            <p style="font-weight:800;margin-bottom:0.8rem;">أنهيت جميع البطاقات في هذه المجموعة! ✓</p>
            <button id="restartFlashBtn" class="btn-good">إعادة البطاقات من جديد</button>
          </div>`;
        document.getElementById("restartFlashBtn").addEventListener("click", () => { initFlashcards(); renderExamView(); });
        return;
      }
      const cur = flashQueue[0];
      body.innerHTML = `
        <div class="flash-stage">
          <div class="muted">المتبقي: <strong>${flashQueue.length}</strong> بطاقة • اضغط على البطاقة لقلبها</div>
          <div id="flashCardBox" class="flash-card">
            <div class="flash-label">${flashFlipped ? "الإجابة" : "السؤال / المصطلح"}</div>
            <div class="flash-text">${flashFlipped ? cur.back : cur.front}</div>
          </div>
          <div class="flash-actions">
            <button id="flashAgainBtn" class="btn-again">نسيتها (أعدها قريباً)</button>
            <button id="flashGoodBtn" class="btn-good">تذكرتها ✓</button>
          </div>
        </div>`;
      document.getElementById("flashCardBox").addEventListener("click", () => { flashFlipped = !flashFlipped; renderExamView(); });
      document.getElementById("flashGoodBtn").addEventListener("click", () => { flashQueue.shift(); flashFlipped = false; renderExamView(); });
      document.getElementById("flashAgainBtn").addEventListener("click", () => {
        const card = flashQueue.shift();
        flashQueue.splice(Math.min(3, flashQueue.length), 0, card);
        flashFlipped = false;
        renderExamView();
      });
    }

    else if (state.examTab === "match") {
      if (!matchState.pairs.length) {
        body.innerHTML = `<p class="muted" style="text-align:center;padding:2rem;">لا توجد عناصر مطابقة لهذا الفصل بعد.</p>`;
        return;
      }
      const allDone = matchState.matched.size === matchState.pairs.length;
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
          <span class="muted">طابق كل اسم أو كتاب بما يناسبه (${matchState.matched.size} / ${matchState.pairs.length})</span>
          <button id="newMatchBtn" class="nav-btn" style="padding:0.3rem 0.7rem;">جولة جديدة</button>
        </div>
        ${allDone ? `<div class="nb-note" style="text-align:center;font-weight:800;">أحسنت! طابقت كل العناصر بنجاح ✓</div>` : ""}
        <div class="match-grid">
          <div class="match-col">
            ${matchState.leftOrder.map(item => {
              const cls = matchState.matched.has(item.i) ? "matched" : (matchState.wrongLeft === item.i ? "wrong" : (matchState.selLeft === item.i ? "selected" : ""));
              return `<button class="match-tile ${cls}" data-mleft="${item.i}">${item.text}</button>`;
            }).join("")}
          </div>
          <div class="match-col">
            ${matchState.rightOrder.map(item => {
              const cls = matchState.matched.has(item.i) ? "matched" : (matchState.wrongRight === item.i ? "wrong" : "");
              return `<button class="match-tile ${cls}" data-mright="${item.i}">${item.text}</button>`;
            }).join("")}
          </div>
        </div>`;

      document.getElementById("newMatchBtn").addEventListener("click", () => { initMatchGame(); renderExamView(); });
      body.querySelectorAll("[data-mleft]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = Number(btn.getAttribute("data-mleft"));
          if (matchState.matched.has(id)) return;
          matchState.selLeft = id;
          matchState.wrongLeft = null;
          matchState.wrongRight = null;
          renderExamView();
        });
      });
      body.querySelectorAll("[data-mright]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = Number(btn.getAttribute("data-mright"));
          if (matchState.matched.has(id) || matchState.selLeft === null) return;
          if (matchState.selLeft === id) {
            matchState.matched.add(id);
            matchState.selLeft = null;
          } else {
            matchState.wrongLeft = matchState.selLeft;
            matchState.wrongRight = id;
            setTimeout(() => { matchState.wrongLeft = null; matchState.wrongRight = null; renderExamView(); }, 550);
          }
          renderExamView();
        });
      });
    }

    else if (state.examTab === "review") {
      const items = [];
      DATA.pages.forEach((pg, idx) => {
        if (state.chapterFilter !== "all" && pg.chapterId !== state.chapterFilter) return;
        (pg.blocks || []).forEach(b => {
          if (state.status[b.id] === "review") items.push({ title: b.title, pageNum: pg.pageNum, idx });
        });
      });
      body.innerHTML = items.length ? items.map(it => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:0.55rem 0.7rem;border-bottom:1px solid var(--border-soft);">
          <span><strong>${it.title}</strong> <span class="muted">(صفحة ${it.pageNum})</span></span>
          <button class="nav-btn" style="padding:0.25rem 0.65rem;" data-rjump="${it.idx}">افتح</button>
        </div>`).join("") : `<p class="muted" style="text-align:center;padding:2rem;">لا توجد فقرات معلّمة بنجمة ★ حالياً.</p>`;
      body.querySelectorAll("[data-rjump]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.pageIndex = Number(btn.getAttribute("data-rjump"));
          state.mode = "read";
          saveState();
          applyUI();
          renderReader();
        });
      });
    }

    else if (state.examTab === "quiz") {
      const qs = filterByChapter(DATA.quizzes);
      if (!qs.length) { body.innerHTML = `<p class="muted" style="text-align:center;padding:2rem;">لا توجد أسئلة أتمتة لهذا الفصل بعد.</p>`; return; }
      const correct = qs.filter(q => state.quiz[q.id] === q.a).length;
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.6rem;">
          <strong>النتيجة: <span style="color:var(--accent);">${correct} / ${qs.length}</span></strong>
          <button id="resetQuizBtn" class="nav-btn" style="padding:0.25rem 0.65rem;">إعادة الاختبار</button>
        </div>
        ${qs.map((q, idx) => {
          const chosen = state.quiz[q.id];
          const done = chosen !== undefined;
          return `
            <div class="quiz-item">
              <p class="quiz-q">${idx + 1}. ${q.q}</p>
              <div class="quiz-opts">
                ${q.opts.map((o, oi) => {
                  const cls = done ? (oi === q.a ? "correct" : (oi === chosen ? "wrong" : "")) : "";
                  return `<button class="quiz-opt ${cls}" data-qid="${q.id}" data-oi="${oi}">${o}</button>`;
                }).join("")}
              </div>
              ${done && q.exp ? `<div class="quiz-exp">${q.exp}</div>` : ""}
            </div>`;
        }).join("")}`;

      body.querySelectorAll("[data-qid]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.quiz[btn.getAttribute("data-qid")] = Number(btn.getAttribute("data-oi"));
          saveState();
          renderExamView();
        });
      });
      document.getElementById("resetQuizBtn").addEventListener("click", () => {
        qs.forEach(q => { delete state.quiz[q.id]; });
        saveState();
        renderExamView();
      });
    }
  }

  // =========================================================================
  // 7. ربط الأحداث والسحب باللمس
  // =========================================================================
  function applyUI() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("data-font", state.font);
    document.body.classList.toggle("spread-mode", state.layout === "spread");
    document.body.classList.toggle("single-mode", state.layout === "single");

    const tObj = THEMES.find(t => t.id === state.theme) || THEMES[0];
    document.getElementById("themeText").textContent = tObj.label;
    document.getElementById("layoutBtnLabel").textContent = state.layout === "spread" ? "صفحتان" : "صفحة واحدة";
    document.getElementById("modeBtnLabel").textContent = state.mode === "read" ? "أسبوع المادة" : "عودة للكتاب";

    document.getElementById("readerView").classList.toggle("hidden", state.mode !== "read");
    document.getElementById("examView").classList.toggle("hidden", state.mode !== "exam");

    ["date", "person", "term", "first"].forEach(k => {
      document.body.classList.toggle("hide-" + k, !!state.blur[k]);
      const chk = document.querySelector(`[data-blur-chk="${k}"]`);
      if (chk) chk.checked = !!state.blur[k];
    });
  }

  function openDrawer() {
    document.getElementById("indexDrawer").classList.add("open");
    document.getElementById("drawerBackdrop").classList.remove("hidden");
  }
  function closeDrawer() {
    document.getElementById("indexDrawer").classList.remove("open");
    document.getElementById("drawerBackdrop").classList.add("hidden");
  }

  function bindSwipeGestures() {
    const area = document.getElementById("bookSpreadContainer");
    let sx = 0, sy = 0, ignore = false;
    area.addEventListener("touchstart", e => {
      if (e.touches.length !== 1) return;
      ignore = !!e.target.closest(".nb-table-wrap");
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });

    area.addEventListener("touchend", e => {
      if (ignore || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        // في الكتاب العربي: السحب لليمين يقلب للصفحة التالية، ولليسار للصفحة السابقة
        if (dx > 0) flipPage("next"); else flipPage("prev");
      }
    }, { passive: true });
  }

  function init() {
    aggregateChunks();
    loadState();
    populateChapterFilter();
    applyUI();
    renderDrawer();
    renderReader();
    bindSwipeGestures();

    document.getElementById("openDrawerBtn").addEventListener("click", openDrawer);
    document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
    document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);

    document.getElementById("openSearchBtn").addEventListener("click", () => {
      document.getElementById("searchModal").classList.remove("hidden");
      const inp = document.getElementById("globalSearchInput");
      inp.focus();
      runGlobalSearch(inp.value);
    });
    document.getElementById("closeSearchBtn").addEventListener("click", () => document.getElementById("searchModal").classList.add("hidden"));
    document.getElementById("searchModal").addEventListener("click", e => { if (e.target.id === "searchModal") e.target.classList.add("hidden"); });
    document.getElementById("globalSearchInput").addEventListener("input", e => runGlobalSearch(e.target.value));

    document.getElementById("toggleModeBtn").addEventListener("click", () => {
      state.mode = state.mode === "read" ? "exam" : "read";
      saveState();
      applyUI();
      if (state.mode === "exam") {
        if (state.examTab === "flashcards") initFlashcards();
        if (state.examTab === "match") initMatchGame();
        renderExamView();
      } else {
        renderReader();
      }
    });

    document.getElementById("layoutToggleBtn").addEventListener("click", () => {
      state.layout = state.layout === "spread" ? "single" : "spread";
      saveState();
      applyUI();
      renderReader();
    });

    document.getElementById("themeBtn").addEventListener("click", () => {
      const i = THEMES.findIndex(t => t.id === state.theme);
      state.theme = THEMES[(i + 1) % THEMES.length].id;
      saveState();
      applyUI();
      toast("الثيم: " + THEMES[(i + 1) % THEMES.length].label);
    });

    document.getElementById("fontUpBtn").addEventListener("click", () => {
      const i = FONTS.indexOf(state.font);
      if (i < FONTS.length - 1) { state.font = FONTS[i + 1]; saveState(); applyUI(); }
    });
    document.getElementById("fontDownBtn").addEventListener("click", () => {
      const i = FONTS.indexOf(state.font);
      if (i > 0) { state.font = FONTS[i - 1]; saveState(); applyUI(); }
    });

    const pop = document.getElementById("blurPopover");
    document.getElementById("blurMenuBtn").addEventListener("click", e => { e.stopPropagation(); pop.classList.toggle("hidden"); });
    document.addEventListener("click", e => { if (!pop.contains(e.target) && !e.target.closest("#blurMenuBtn")) pop.classList.add("hidden"); });
    document.querySelectorAll("[data-blur-chk]").forEach(chk => {
      chk.addEventListener("change", () => {
        const k = chk.getAttribute("data-blur-chk");
        state.blur[k] = chk.checked;
        document.querySelectorAll(".hl-" + k).forEach(el => el.classList.remove("revealed"));
        saveState();
        applyUI();
      });
    });
    document.getElementById("clearBlurBtn").addEventListener("click", () => {
      state.blur = { date: false, person: false, term: false, first: false };
      document.querySelectorAll(".hl").forEach(el => el.classList.remove("revealed"));
      saveState();
      applyUI();
    });

    document.getElementById("prevSpreadBtn").addEventListener("click", () => flipPage("prev"));
    document.getElementById("nextSpreadBtn").addEventListener("click", () => flipPage("next"));

    document.getElementById("chapterFilterSelect").addEventListener("change", e => {
      state.chapterFilter = e.target.value;
      saveState();
      initFlashcards();
      initMatchGame();
      renderExamView();
    });

    document.querySelectorAll(".etab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.examTab = btn.getAttribute("data-etab");
        saveState();
        if (state.examTab === "flashcards") initFlashcards();
        if (state.examTab === "match") initMatchGame();
        renderExamView();
      });
    });

    window.addEventListener("resize", () => { if (state.mode === "read") renderReader(); });
  }

  window.addEventListener("DOMContentLoaded", init);
})();
