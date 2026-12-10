/* ==========================================================================
   mmlab@SIGS Portal — Rendering & Bilingual Controller
   ========================================================================== */

(function () {
  const DATA = window.MMLAB_PORTAL;
  if (!DATA) return;

  const GROUP_COLORS = {
    seea: "#3b5284",
    edle: "#2f7d86",
    agentic: "#6e6582",
  };

  const I18N = {
    en: {
      navAbout: "About",
      navGroups: "Groups",
      navNews: "News",
      navResearch: "Research",
      navPeople: "People",
      navAlumni: "Alumni",
      navJoin: "Join Us",

      heroTagline: "Multimedia Laboratory",
      heroSub:
        "Autonomous Multimedia Intelligence, Embodied Foundation Models, Efficient Real-Time VLA Systems, and Distributed Large-Model Training.",
      heroBtnGroups: "Research Groups",
      heroBtnJoin: "Join Us",

      aboutEyebrow: "About / <span class='brand-mark'>mmlab@SIGS</span>",
      aboutTitle: "From Digital Perception to Physical Embodied Intelligence",
      aboutP1:
        "At mmlab@SIGS (Tsinghua Shenzhen International Graduate School), led by <a class='inline-accent' href='./zwang/'>Prof. Zhi Wang</a> together with <a class='inline-accent' href='./jyjiang/'>Dr. Jingyan Jiang</a> and <a class='inline-accent' href='https://mengyuan404.github.io/' target='_blank' rel='noopener noreferrer'>Dr. Yuan Meng</a>, we conduct interdisciplinary research across autonomous multimedia intelligence, industrial foundation models, embodied AI, and distributed machine learning.",
      aboutP2:
        "Building on our long-standing foundations in large-scale networked multimedia systems, we advance an integrated paradigm of autonomous perception, intelligent generation, and self-organizing execution—backed by 230+ <a class='inline-accent' href='./zwang/publications.html'>publications</a> in CVPR, ICCV, ECCV, NeurIPS, ICML, ICLR, AAAI, ACM MM, SIGCOMM, and IEEE TPAMI/TMM.",
      ap1: "Autonomous Multimedia Intelligence",
      ap2: "Embodied AI & World Models",
      ap3: "Efficient VLA & Model Compression",
      ap4: "Distributed Large-Model Training",
      archCapLeft: "Information Building · Tsinghua SIGS",
      archCapRight: "Shenzhen, China",

      groupsEyebrow: "Research Collectives",
      groupsTitle: "Three Focused Research Groups",
      groupsSub:
        "Enter each group's dedicated site for project pages, open-source code, demos, and team updates.",
      exploreGroup: "Explore Group",

      newsEyebrow: "<span class='brand-mark'>mmlab@SIGS</span>",
      newsTitle: "News & Milestones",

      m2aEyebrow: "Flagship Benchmark · 2026",
      m2aSub:
        "An open-source diagnostic benchmark for bimanual robotic manipulation—systematically evaluating cognitive reasoning, precise execution, and closed-loop feedback composition.",
      m2aP1: "Mind · Reasoning",
      m2aP2: "Act · Execution",
      m2aP3: "Mind2Act · Closed-Loop",
      m2aM1: "Bimanual Tasks",
      m2aM2: "Domains",
      m2aM3: "Configurations",
      m2aWeb: "Explore Benchmark",
      m2aT1: "Cooking",
      m2aT2: "Conveyor Assembly",
      m2aT3: "Bridge Building",
      m2aT4: "Cake Decorating",

      researchEyebrow: "Selected Work",
      researchTitle: "Featured Publications",
      researchSub:
        "Recent representative papers spanning embodied world models, real-time VLA control, spatial benchmarks, and distributed training.",
      allPubsLink: "Full Publications (230+)",
      filterAll: "All Groups",
      filterSeea: "Self-Evolving (SEEA)",
      filterEdle: "Efficient Embodiment (EDLE)",
      filterAgentic: "Agentic & Training",

      peopleEyebrow: "People",
      peopleTitle: "Faculty & Researchers",
      peopleSub:
        "Faculty advisors and current Ph.D. & Master's researchers in Shenzhen.",
      tabPhd: "Ph.D. Students",
      tabMasters: "Master's Students",
      pwEyebrow: "Life at <span class='brand-mark'>mmlab@SIGS</span>",
      pwTitle: "Group Photo Wall",

      alumniEyebrow: "Alumni Network",
      alumniTitle: "Where Our Graduates Go",
      alumniSub:
        "Our graduates pursue doctoral studies at leading global universities and research/engineering careers across premier AI labs and technology companies.",
      alumniStatSub: "Ph.D. & M.S. Graduates",
      alumniFootnote:
        "Selected recent alumni destinations listed above; historical cohort records are continuously updated.",

      joinEyebrow: "Careers & Collaboration",
      joinTitle: "Join <span class='brand-mark'>mmlab@SIGS</span>",
      joinDesc:
        "We welcome motivated Postdoctoral Researchers, Ph.D. & Master's applicants, Undergraduate Interns, and industry partners passionate about embodied intelligence, world models, efficient AI, and distributed systems.",
      joinApply: "Application Guide",
      joinBook: "Book a Meeting",
      joinRole1: "Postdocs",
      joinRole2: "Ph.D. & M.S.",
      joinRole3: "Undergrad Interns",
      joinRole4: "Industry Collaboration",
      joinContactsHead: "Direct Contacts",
      jc1: "Postdoctoral Recruiting",
      jc2: "Prospective Students & Lab Inquiry",
      jc3: "SEEA Group & Visiting Scholars",

      footerAddr:
        "Room 1708, Information Building, Tsinghua Campus, University Town of Shenzhen, Nanshan District, Shenzhen, China.",
      footerGroups: "Research Groups",
      footerFaculty: "Faculty",
      footerArchives: "Resources",
      footerPubs: "Full Publications",
      footerAwards: "Honors & Awards",
      footerApply: "Application Guide",
    },
    zh: {
      navAbout: "实验室简介",
      navGroups: "研究小组",
      navNews: "近期动态",
      navResearch: "代表成果",
      navPeople: "团队成员",
      navAlumni: "校友去向",
      navJoin: "加入我们",

      heroTagline: "多媒体与具身智能实验室",
      heroSub:
        "聚焦自主多媒体智能、工业具身大模型、实时高效 VLA 控制与跨集群分布式训练，推动人工智能从数字世界走向真实物理世界。",
      heroBtnGroups: "进入三大研究小组",
      heroBtnJoin: "加入我们",

      aboutEyebrow: "关于我们 / <span class='brand-mark'>mmlab@SIGS</span>",
      aboutTitle: "从数字感知走向物理世界的具身智能",
      aboutP1:
        "mmlab@SIGS 隶属清华大学深圳国际研究生院，由<a class='inline-accent' href='./zwang/index-zh.html'>王智副教授</a>牵头，联合<a class='inline-accent' href='./jyjiang/zh/'>姜婧妍研究员</a>与<a class='inline-accent' href='https://mengyuan404.github.io/' target='_blank' rel='noopener noreferrer'>孟媛老师</a>共同指导，长期深耕自主多媒体智能、工业大模型、具身智能与分布式机器学习的交叉前沿。",
      aboutP2:
        "依托课题组在大规模网络多媒体系统上的长期积累，实验室推进“自主感知—智能生成—自组织执行”的一体化范式，已在 CVPR、ICCV、ECCV、NeurIPS、ICML、ICLR、AAAI、ACM MM、SIGCOMM 与 IEEE TPAMI/TMM 等顶级会议期刊发表 <a class='inline-accent' href='./zwang/publications.html'>230 余篇论文</a>。",
      ap1: "自主多媒体智能",
      ap2: "具身智能与世界模型",
      ap3: "高效 VLA 与模型压缩",
      ap4: "分布式大模型训练",
      archCapLeft: "清华大学深圳国际研究生院 · 信息楼",
      archCapRight: "深圳 · 西丽大学城",

      groupsEyebrow: "Research Collectives",
      groupsTitle: "三大核心研究小组",
      groupsSub:
        "点击进入各研究小组独立主页，浏览完整项目演示、开源代码、论文列表与团队信息。",
      exploreGroup: "进入小组主页",

      newsEyebrow: "<span class='brand-mark'>mmlab@SIGS</span>",
      newsTitle: "近期动态与亮点",

      m2aEyebrow: "旗舰开源基准 · 2026",
      m2aSub:
        "面向双臂机器人操作的开源诊断基准，系统解耦具身认知（Mind）、物理执行（Act）与环境反馈闭环组合（Mind2Act）三大核心能力。",
      m2aP1: "Mind · 认知推理",
      m2aP2: "Act · 精准执行",
      m2aP3: "Mind2Act · 闭环组合",
      m2aM1: "双臂任务",
      m2aM2: "真实领域",
      m2aM3: "评测配置",
      m2aWeb: "访问基准官网",
      m2aT1: "长程烹饪",
      m2aT2: "传送带配餐",
      m2aT3: "搭桥组装",
      m2aT4: "蛋糕裱花",

      researchEyebrow: "Selected Work",
      researchTitle: "近期代表性论文",
      researchSub:
        "涵盖具身世界模型、实时 VLA 操控、空间推理基准与广域网分布式训练等核心研究进展。",
      allPubsLink: "全部论文列表（230+）",
      filterAll: "全部成果",
      filterSeea: "自进化智能体 (SEEA)",
      filterEdle: "高效具身 (EDLE)",
      filterAgentic: "智能体与训练 (Agentic)",

      peopleEyebrow: "People",
      peopleTitle: "导师与在读成员",
      peopleSub:
        "课题组指导教师与来自三大研究小组的在读博士生、硕士生名录。",
      tabPhd: "博士研究生",
      tabMasters: "硕士研究生",
      pwEyebrow: "Life at <span class='brand-mark'>mmlab@SIGS</span>",
      pwTitle: "实验室照片墙",

      alumniEyebrow: "Alumni Network",
      alumniTitle: "毕业生与校友去向",
      alumniSub:
        "往届毕业生广泛赴海内外一流高校继续深造，或就职于头部科技企业与前沿大模型机构。",
      alumniStatSub: "往届硕博毕业生",
      alumniFootnote:
        "上方展示已整理的部分近期校友去向，历届完整校友档案持续补充中。",

      joinEyebrow: "Careers & Collaboration",
      joinTitle: "欢迎加入 <span class='brand-mark'>mmlab@SIGS</span>",
      joinDesc:
        "实验室常年招收博士后、博士与硕士研究生及本科科研实习生，并开放具身智能与工业大模型产学研合作。欢迎数理扎实、热爱动手构建真实系统的同学联系。",
      joinApply: "查看申请指南",
      joinBook: "预约交流面谈",
      joinRole1: "博士后研究员",
      joinRole2: "博士与硕士研究生",
      joinRole3: "本科科研实习生",
      joinRole4: "产学研合作",
      joinContactsHead: "联系渠道",
      jc1: "博士后招聘专线",
      jc2: "硕博招生与实验室合作",
      jc3: "SEEA 小组与访问学者",

      footerAddr: "中国深圳市南山区西丽大学城清华校区信息楼 1708 室",
      footerGroups: "研究小组",
      footerFaculty: "指导教师",
      footerArchives: "资料与档案",
      footerPubs: "全部论文列表",
      footerAwards: "荣誉与奖项",
      footerApply: "招生申请指南",
    },
  };

  let state = {
    lang: localStorage.getItem("mmlab_portal_lang") || "en",
    filter: "all",
    rosterTab: "phd",
    photoIdx: 0,
  };
  if (state.lang !== "en" && state.lang !== "zh") state.lang = "en";

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || "";

  function applyStaticI18n() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    $$("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    $$("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    $$("[data-href-en][data-href-zh]").forEach((el) => {
      el.setAttribute("href", state.lang === "zh" ? el.dataset.hrefZh : el.dataset.hrefEn);
    });
    $$(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
  }

  function renderGroups() {
    const host = $("#groups-triptych");
    if (!host) return;
    host.innerHTML = DATA.groups
      .map(
        (g) => `
          <a class="lc-col" href="${g.href}">
            <div class="lc-body">
              <div class="lc-top">
                <span class="lc-num">${g.index}</span>
              </div>
              <h3>${g.name[state.lang]}</h3>
              <p>${g.summary[state.lang]}</p>
            </div>
            <div class="lc-foot">
              <span class="lc-leads">${g.leads[state.lang]}</span>
              <span class="lc-cta">${t("exploreGroup")} &rarr;</span>
            </div>
          </a>
        `
      )
      .join("");
  }

  function renderNewsAndSpotlights() {
    const spHost = $("#spotlight-pair");
    if (spHost) {
      spHost.innerHTML = DATA.spotlightCards
        .map(
          (c) => `
          <a class="spotlight-card" href="${c.href}">
            <span class="spotlight-num" aria-hidden="true">${c.num}</span>
            <div class="spotlight-label">${c.label[state.lang]}</div>
            <h3>${c.title[state.lang]}</h3>
            <p>${c.body[state.lang]}</p>
            <span class="spotlight-more">${c.linkLabel[state.lang]} &rarr;</span>
          </a>
        `
        )
        .join("");
    }

    const newsHost = $("#news-list");
    if (newsHost) {
      newsHost.innerHTML = DATA.news
        .map((n) => {
          const isExt = /^https?:\/\//.test(n.href);
          const attrs = isExt ? ' target="_blank" rel="noopener noreferrer"' : "";
          return `
            <li class="news-item">
              <span class="news-date">${n.date}</span>
              <span class="news-text"><a href="${n.href}"${attrs}>${n[state.lang]}</a></span>
            </li>
          `;
        })
        .join("");
    }
  }

  function renderPublications() {
    const host = $("#pub-ledger");
    if (!host) return;
    const list =
      state.filter === "all"
        ? DATA.publications.slice(0, 5)
        : DATA.publications.filter((p) => p.group === state.filter);

    host.innerHTML = list
      .map((p) => {
        const dotColor = GROUP_COLORS[p.group] || "#2C20E0";
        const links = p.links
          .map((l) => {
            const isExt = /^https?:\/\//.test(l.href);
            const attrs = isExt ? ' target="_blank" rel="noopener noreferrer"' : "";
            return `<a class="pub-link" href="${l.href}"${attrs}>${l.label}${isExt ? " ↗" : " →"}</a>`;
          })
          .join("");
        return `
          <article class="pub-row">
            <div class="pub-meta">
              <span class="pub-venue">${p.venue}</span>
              <span class="pub-group-tag"><span class="group-dot" style="background:${dotColor};"></span>${p.groupShort}</span>
            </div>
            <div>
              <h3 class="pub-title">${p.title}</h3>
              <p class="pub-authors">${p.authors}</p>
              <p class="pub-summary">${p.summary[state.lang]}</p>
            </div>
            <div class="pub-links">${links}</div>
          </article>
        `;
      })
      .join("");

    $$(".filter-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === state.filter);
    });
  }

  function renderFaculty() {
    const host = $("#faculty-grid");
    if (!host) return;
    host.innerHTML = DATA.faculty
      .map((f) => {
        const avatar = f.photo
          ? `<img class="progressive-img" src="${f.photo}" alt="${f.nameEn}" width="120" height="120" style="object-position:${f.photoPos || "50% 25%"};" loading="lazy" decoding="async" />`
          : `<span class="faculty-monogram">${f.monogram}</span>`;
        const primary = state.lang === "zh" ? f.nameZh : f.nameEn;
        const secondary = state.lang === "zh" ? f.nameEn : f.nameZh;
        const primaryHref = f.links[0] ? (state.lang === "zh" ? f.links[0].hrefZh : f.links[0].hrefEn) : `mailto:${f.email}`;
        const primaryExt = f.links[0] && f.links[0].external ? ' target="_blank" rel="noopener noreferrer"' : "";
        const allLinks = f.links
          .map((l) => {
            const href = state.lang === "zh" ? l.hrefZh : l.hrefEn;
            const ext = l.external ? ' target="_blank" rel="noopener noreferrer"' : "";
            return `<a href="${href}"${ext}>${l.label[state.lang]}${l.external ? " ↗" : ""}</a>`;
          })
          .concat(`<a href="mailto:${f.email}">Email</a>`)
          .join("");
        return `
          <article class="faculty-card">
            <div class="faculty-portrait-stage">
              <a class="faculty-photo${f.photo ? "" : " is-monogram"}" href="${primaryHref}"${primaryExt} aria-label="${f.nameEn}">${avatar}</a>
            </div>
            <div class="faculty-body">
              <h3 class="faculty-name"><a href="${primaryHref}"${primaryExt}>${primary}<span>${secondary}</span></a></h3>
              <div class="faculty-role">${f.role[state.lang]}</div>
              <div class="faculty-links">${allLinks}</div>
            </div>
          </article>
        `;
      })
      .join("");
    wireProgressiveImages(host);
  }

  function renderStudents() {
    const host = $("#student-grid");
    if (!host) return;
    const list = DATA.students[state.rosterTab] || [];

    const phdBtn = $("#tab-phd");
    const msBtn = $("#tab-masters");
    if (phdBtn) {
      phdBtn.textContent = `${t("tabPhd")} (${DATA.students.phd.length})`;
      phdBtn.classList.toggle("active", state.rosterTab === "phd");
    }
    if (msBtn) {
      msBtn.textContent = `${t("tabMasters")} (${DATA.students.masters.length})`;
      msBtn.classList.toggle("active", state.rosterTab === "masters");
    }

    host.innerHTML = list
      .map((s) => {
        const color = GROUP_COLORS[s.group] || "#4338CA";
        const mainName = state.lang === "zh" && s.zh ? s.zh : s.en;
        const subName = state.lang === "zh" && s.zh ? s.en : s.zh;
        const extIcon = s.url ? `<span class="s-ext" aria-hidden="true">↗</span>` : "";
        const dot = `<span class="s-dot" style="background:${color};" aria-hidden="true"></span>`;
        const inner = `<span class="s-label">${dot}<span class="s-name">${mainName}</span>${subName ? `<span class="sub">${subName}</span>` : ""}</span><span class="yr">${extIcon}'${s.year.slice(-2)}</span>`;
        if (s.url) {
          return `<a class="student-entry is-linked" href="${s.url}" target="_blank" rel="noopener noreferrer" title="${mainName} — Homepage">${inner}</a>`;
        }
        return `<div class="student-entry">${inner}</div>`;
      })
      .join("");
  }

  function renderAlumni() {
    const destHost = $("#dest-row");
    const tableHost = $("#alumni-table");
    if (destHost) {
      destHost.innerHTML = DATA.alumniDestinations
        .map((d) => `<span class="dest-tag">${d}</span>`)
        .join("");
    }
    if (tableHost) {
      tableHost.innerHTML = DATA.alumni
        .map((a) => {
          const name = state.lang === "zh" && a.zh ? `${a.zh} · ${a.en}` : `${a.en}${a.zh ? ` · ${a.zh}` : ""}`;
          const nameHtml = a.url
            ? `<a href="${a.url}" target="_blank" rel="noopener noreferrer"><span class="a-name-text">${name}</span> <span class="s-ext" aria-hidden="true">↗</span></a>`
            : name;
          return `
            <div class="alumni-cell">
              <div class="alumni-name">${nameHtml}</div>
              <div class="alumni-cohort">${a.degree} · ${a.cohort}</div>
              <div class="alumni-place">&rarr; ${a.destination}</div>
            </div>
          `;
        })
        .join("");
    }
  }

  let photoWallBound = false;

  function wireProgressiveImages(scope) {
    (scope || document).querySelectorAll("img.progressive-img").forEach((img) => {
      if (img.dataset.progBound) return;
      img.dataset.progBound = "1";
      const mark = () => img.classList.add("is-loaded");
      if (img.complete && img.naturalWidth > 0) {
        mark();
      } else {
        img.addEventListener("load", mark, { once: true });
        img.addEventListener("error", mark, { once: true });
      }
    });
  }

  function renderPhotoWall() {
    const items = DATA.labMoments || [];
    const track = $("#photowall-track");
    const dots = $("#photowall-dots");
    if (!items.length || !track || !dots) return;

    if (!track.children.length) {
      track.innerHTML = items
        .map((it, idx) => {
          const lqipStyle = it.lqip
            ? ` style="background-image:url('${it.lqip}');background-position:${it.pos || "50% 50%"};"`
            : "";
          const srcsetAttr = it.srcset ? ` srcset="${it.srcset}" sizes="${it.sizes || "100vw"}"` : "";
          return `
            <div class="photowall-slide"${lqipStyle}>
              <img class="progressive-img" src="${it.src}"${srcsetAttr} alt="mmlab@SIGS photo ${idx + 1}" style="object-position:${it.pos || "50% 50%"};" loading="lazy" decoding="async" />
            </div>
          `;
        })
        .join("");

      wireProgressiveImages(track);

      dots.innerHTML = items
        .map(
          (_, idx) =>
            `<button type="button" class="pw-dot ${idx === 0 ? "active" : ""}" data-pw="${idx}" aria-label="Slide ${idx + 1}"></button>`
        )
        .join("");
    }

    function updateDots(idx) {
      state.photoIdx = idx;
      dots.querySelectorAll(".pw-dot").forEach((d, i) => d.classList.toggle("active", i === idx));
    }

    function goTo(idx) {
      const target = (idx + items.length) % items.length;
      track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
      updateDots(target);
    }

    if (photoWallBound) return;
    photoWallBound = true;

    dots.querySelectorAll(".pw-dot").forEach((btn) => {
      btn.addEventListener("click", () => goTo(Number(btn.dataset.pw)));
    });

    ["#pw-prev", "#pw-float-prev"].forEach((sel) => {
      $(sel)?.addEventListener("click", () => goTo(state.photoIdx - 1));
    });
    ["#pw-next", "#pw-float-next"].forEach((sel) => {
      $(sel)?.addEventListener("click", () => goTo(state.photoIdx + 1));
    });

    // Sync active dot on native trackpad/touch horizontal scroll
    let scrollTimer = 0;
    track.addEventListener(
      "scroll",
      () => {
        if (!track.clientWidth) return;
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          const idx = Math.round(track.scrollLeft / track.clientWidth);
          if (idx >= 0 && idx < items.length) updateDots(idx);
        }, 60);
      },
      { passive: true }
    );

    // Lightbox photo preview on click (without dragging)
    const lb = $("#pw-lightbox");
    const lbImg = $("#pw-lb-img");
    const lbCap = $("#pw-lb-cap");
    let lbIdx = 0;

    function showLightbox(idx) {
      if (!lb || !lbImg) return;
      lbIdx = (idx + items.length) % items.length;
      const it = items[lbIdx];
      lbImg.src = it.fullSrc || it.src;
      lbImg.alt = (it.caption && it.caption[state.lang]) || `mmlab@SIGS photo ${lbIdx + 1}`;
      if (lbCap) {
        lbCap.textContent = (it.caption && it.caption[state.lang]) || "";
      }
      lb.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      if (!lb || lb.hidden) return;
      lb.hidden = true;
      document.body.style.overflow = "";
    }

    $("#pw-lb-close")?.addEventListener("click", closeLightbox);
    $("#pw-lb-prev")?.addEventListener("click", () => showLightbox(lbIdx - 1));
    $("#pw-lb-next")?.addEventListener("click", () => showLightbox(lbIdx + 1));
    lb?.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (!lb || lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showLightbox(lbIdx - 1);
      else if (e.key === "ArrowRight") showLightbox(lbIdx + 1);
    });

    // Desktop mouse drag-to-swipe + click-to-preview support
    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    let movedDist = 0;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") return;
      isDown = true;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      movedDist = 0;
      track.classList.add("dragging");
      track.setPointerCapture(e.pointerId);
    });
    track.addEventListener("pointermove", (e) => {
      if (!isDown) return;
      movedDist = Math.max(movedDist, Math.abs(e.clientX - startX));
      track.scrollLeft = startScroll - (e.clientX - startX);
    });
    const endDrag = () => {
      if (!isDown) return;
      isDown = false;
      track.classList.remove("dragging");
      if (movedDist < 8) {
        showLightbox(state.photoIdx);
        return;
      }
      const delta = track.scrollLeft - startScroll;
      const threshold = track.clientWidth * 0.14;
      if (delta > threshold) goTo(state.photoIdx + 1);
      else if (delta < -threshold) goTo(state.photoIdx - 1);
      else goTo(state.photoIdx);
    };
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    track.addEventListener("click", (e) => {
      if (e.pointerType === "mouse") return;
      if (movedDist < 8) showLightbox(state.photoIdx);
    });

    // Keyboard navigation when focused
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(state.photoIdx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(state.photoIdx - 1);
      }
    });
  }

  function renderAll() {
    applyStaticI18n();
    renderGroups();
    renderNewsAndSpotlights();
    renderPublications();
    renderFaculty();
    renderStudents();
    renderPhotoWall();
    renderAlumni();
  }

  function bindEvents() {
    $$(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        localStorage.setItem("mmlab_portal_lang", state.lang);
        renderAll();
      });
    });

    $$(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        renderPublications();
      });
    });

    $("#tab-phd")?.addEventListener("click", () => {
      state.rosterTab = "phd";
      renderStudents();
    });
    $("#tab-masters")?.addEventListener("click", () => {
      state.rosterTab = "masters";
      renderStudents();
    });

    const menuBtn = $("#mobile-menu-btn");
    const drawer = $("#mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      drawer.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => {
          drawer.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        })
      );
    }

    const nav = $(".site-nav");
    const hero = $(".hero");
    const aboutStage = $("#about");
    const aboutScrim = $(".about-scrim");
    const aboutContent = $(".about-overlay-content");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const navLinks = $$(".nav-link-pill[href^='#']");
    const navTargets = navLinks
      .map((link) => ({
        link,
        el: $(link.getAttribute("href")),
        top: 0,
      }))
      .filter((item) => item.el);

    // Cached layout metrics (re-measured only on resize / load / dynamic tab change — zero layout thrash during scroll)
    let vh = window.innerHeight || 900;
    let docHeight = document.documentElement.scrollHeight;
    let aboutTop = 0;

    const measureLayout = () => {
      vh = window.innerHeight || 900;
      docHeight = document.documentElement.scrollHeight;
      const scrollY = window.scrollY;
      navTargets.forEach((item) => {
        item.top = item.el.getBoundingClientRect().top + scrollY;
      });
      if (aboutStage) {
        aboutTop = aboutStage.getBoundingClientRect().top + scrollY;
      }
    };

    let lastScrolled = null;
    let lastActiveId = null;
    let lastAboutP = -1;
    let scrollRaf = 0;

    const applyAboutProgress = (p) => {
      if (p === lastAboutP) return;
      lastAboutP = p;
      if (aboutScrim) aboutScrim.style.opacity = p.toFixed(4);
      if (aboutContent) {
        aboutContent.style.opacity = (0.15 + p * 0.85).toFixed(4);
        aboutContent.style.transform = `translate3d(0, ${((1 - p) * 28).toFixed(2)}px, 0)`;
      }
    };

    const updateOnScroll = () => {
      scrollRaf = 0;
      const y = window.scrollY;

      const isScrolled = y > 40;
      if (nav && isScrolled !== lastScrolled) {
        lastScrolled = isScrolled;
        nav.classList.toggle("scrolled", isScrolled);
      }

      // Scroll-spy using cached tops (O(1), zero getBoundingClientRect calls)
      let activeId = "";
      if (y > 80 && navTargets.length) {
        if (vh + y >= docHeight - 40) {
          activeId = navTargets[navTargets.length - 1].el.id;
        } else {
          const probeY = y + vh * 0.32;
          for (let i = 0; i < navTargets.length; i++) {
            if (navTargets[i].top <= probeY) activeId = navTargets[i].el.id;
          }
        }
      }
      if (activeId !== lastActiveId) {
        lastActiveId = activeId;
        navTargets.forEach(({ link, el }) => {
          link.classList.toggle("active", el.id === activeId);
        });
      }

      // About scrim + content glide (short-circuited outside active scroll window)
      if (aboutStage) {
        if (reducedMotion) {
          applyAboutProgress(1);
        } else {
          const scrolledIn = y - aboutTop;
          const p = Math.max(0, Math.min(1, (scrolledIn - vh * 0.06) / (vh * 0.52)));
          applyAboutProgress(p);
        }
      }
    };

    const scheduleScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(updateOnScroll);
    };

    const onResize = () => {
      measureLayout();
      scheduleScroll();
    };

    window.addEventListener("scroll", scheduleScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("load", onResize, { passive: true });

    // Re-measure cached offsets whenever dynamic lists change height
    $$(".filter-tab, #tab-phd, #tab-masters, .lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => requestAnimationFrame(onResize));
    });

    measureLayout();
    updateOnScroll();

    const revealAboveFold = () => {
      const limit = window.innerHeight * 0.98;
      $$(".reveal:not(.is-visible)").forEach((el) => {
        if (el.getBoundingClientRect().top <= limit) {
          el.classList.add("is-visible");
        }
      });
    };

    if ("IntersectionObserver" in window) {
      // Pause Hero breathing animations immediately once scrolled offscreen (0% GPU cost below fold)
      if (hero) {
        const heroIo = new IntersectionObserver(
          (entries) => {
            hero.classList.toggle("is-offscreen", !entries[0].isIntersecting);
          },
          { threshold: 0 }
        );
        heroIo.observe(hero);
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting || e.boundingClientRect.top <= window.innerHeight) {
              e.target.classList.add("is-visible");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0, rootMargin: "0px 0px -12px 0px" }
      );
      $$(".reveal").forEach((el) => io.observe(el));
      window.addEventListener("scroll", revealAboveFold, { passive: true });
      window.addEventListener("hashchange", () => requestAnimationFrame(revealAboveFold));
      revealAboveFold();
    } else {
      $$(".reveal").forEach((el) => el.classList.add("is-visible"));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    wireProgressiveImages(document);
    bindEvents();
  });
})();
