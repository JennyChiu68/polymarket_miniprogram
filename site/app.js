(function () {
  const baseMarkets = [
    {
      id: "gold-june",
      category: "贵金属",
      title: "6月末白银触及价位赔率？",
      badges: ["重点", "热议"],
      vipView: "白银赔率分布更分散，说明市场对波动区间仍有明显分歧，短线更适合结合美元与实际利率交叉验证。",
      focusTail: "重点观察美元指数、实际利率与黄金联动是否带动白银补涨。",
      trigger: "关注美国通胀、联储措辞和避险情绪是否同步抬升。",
      scenarios: [
        { title: "6月末前，白银触及低位$65", due: "07/01 01:30:00", probability: 64 },
        { title: "6月末前，白银触及低位$70", due: "07/01 01:30:00", probability: 24 },
        { title: "6月末前，白银维持在$70以上", due: "07/01 01:30:00", probability: 12 }
      ]
    },
    {
      id: "fed-cuts",
      category: "美联储",
      title: "美联储年内降息路径赔率观察",
      badges: ["重点", "热议"],
      vipView: "主情景仍围绕温和降息展开，说明市场尚未完全接受更激进宽松路径，短线定价仍受通胀与就业牵引。",
      focusTail: "重点观察核心通胀、非农数据和美联储官员讲话后的重新定价。",
      trigger: "关注CPI、PCE、非农与议息会后新闻发布会。",
      scenarios: [
        { title: "2026年内降息2次", due: "12/19 03:00:00", probability: 46 },
        { title: "2026年内降息3次", due: "12/19 03:00:00", probability: 28 },
        { title: "2026年内仅降息1次", due: "12/19 03:00:00", probability: 18 },
        { title: "2026年内不降息", due: "12/19 03:00:00", probability: 8 }
      ]
    },
    {
      id: "oil-july",
      category: "能源",
      title: "原油7月价格区间赔率观察",
      badges: ["重点"],
      vipView: "原油赔率更依赖供给扰动与库存节奏，当前主情景并不极端，说明市场仍在等待事件驱动确认。",
      focusTail: "重点看库存数据、OPEC+口风与中东风险是否推动价格重估。",
      trigger: "关注EIA周度库存、产油国表态和地缘升级信号。",
      scenarios: [
        { title: "7月布油维持在$80-$90区间", due: "07/31 05:00:00", probability: 42 },
        { title: "7月布油重回$90以上", due: "07/31 05:00:00", probability: 31 },
        { title: "7月布油回落至$80以下", due: "07/31 05:00:00", probability: 27 }
      ]
    },
    {
      id: "eurusd-year",
      category: "外汇",
      title: "欧元/美元年内区间赔率",
      badges: ["热议"],
      vipView: "外汇赔率分布接近均衡，说明市场对美元强弱并未形成单边一致预期，适合结合利差与风险偏好观察。",
      focusTail: "重点看美债收益率、欧央行预期与美元指数是否形成同向驱动。",
      trigger: "关注欧美利率路径变化与关键经济数据的意外值。",
      scenarios: [
        { title: "2026年欧元/美元触及高位1.26", due: "12/31 23:00:00", probability: 37 },
        { title: "2026年欧元/美元维持1.12-1.26", due: "12/31 23:00:00", probability: 34 },
        { title: "2026年欧元/美元回落至1.12以下", due: "12/31 23:00:00", probability: 29 }
      ]
    },
    {
      id: "geopolitics-2026",
      category: "地缘局势",
      title: "俄乌局势年内演变赔率观察",
      badges: ["重点", "热议"],
      vipView: "地缘主题赔率更容易被突发事件打断，当前主情景只略占优，说明市场仍把不确定性保留在价格里。",
      focusTail: "重点看外交斡旋节奏、军援变化与能源价格是否形成联动反应。",
      trigger: "关注停火谈判窗口、前线升级与欧美政策转向信号。",
      scenarios: [
        { title: "2026年内局势阶段性缓和", due: "12/31 23:00:00", probability: 41 },
        { title: "2026年内维持高波动僵持", due: "12/31 23:00:00", probability: 39 },
        { title: "2026年内再度明显升级", due: "12/31 23:00:00", probability: 20 }
      ]
    },
    {
      id: "us-gdp-q1",
      category: "宏观政策",
      title: "美国Q1国内生产总值增速区间？",
      badges: ["热议"],
      vipView: "宏观数据类赔率通常会在公布前后快速收敛，当前主情景并不极端，说明市场对最终读数仍保留调整空间。",
      focusTail: "重点看消费、库存与通胀口径变化是否推动主赔率切换。",
      trigger: "关注GDP初值、修正值以及同步发布的消费与价格分项。",
      scenarios: [
        { title: "美国Q1 GDP增速在2.0%-2.5%", due: "04/30 08:00:00", probability: 38 },
        { title: "美国Q1 GDP增速在1.5%-2.0%", due: "04/30 08:00:00", probability: 34 },
        { title: "美国Q1 GDP增速高于2.5%", due: "04/30 08:00:00", probability: 17 },
        { title: "美国Q1 GDP增速低于1.5%", due: "04/30 08:00:00", probability: 11 }
      ]
    }
  ];

  const state = {
    tab: "board",
    boardFilter: "重点关注",
    countdown: 120,
    markets: deepClone(baseMarkets)
  };

  const tabContent = document.getElementById("tab-content");
  const leadGrid = document.getElementById("lead-grid");
  const pageTime = document.getElementById("page-time");
  const countdown = document.getElementById("countdown");
  const refreshBtn = document.getElementById("refresh-btn");
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function formatNow() {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const hh = String(now.getHours()).padStart(2, "0");
    const mi = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    return mm + "/" + dd + " " + hh + ":" + mi + ":" + ss;
  }

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function topScenario(market) {
    return market.scenarios.reduce(function (best, current) {
      return current.probability > best.probability ? current : best;
    });
  }

  function normalizeScenarios(scenarios) {
    const draft = scenarios.map(function (item) {
      return Math.max(5, item.probability + randomInt(-3, 3));
    });

    const total = draft.reduce(function (sum, value) {
      return sum + value;
    }, 0);

    const adjusted = draft.map(function (value) {
      return Math.round((value / total) * 100);
    });

    let diff = 100 - adjusted.reduce(function (sum, value) {
      return sum + value;
    }, 0);

    while (diff !== 0) {
      const index = adjusted.indexOf(Math.max.apply(null, adjusted));
      adjusted[index] += diff > 0 ? 1 : -1;
      diff += diff > 0 ? -1 : 1;
    }

    scenarios.forEach(function (scenario, index) {
      scenario.probability = adjusted[index];
    });
  }

  function updateMarkets() {
    state.markets.forEach(function (market) {
      normalizeScenarios(market.scenarios);
      market.updatedAt = formatNow();
    });
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function badgeHtml(label) {
    const type = label === "重点" ? "badge-focus" : "badge-talk";
    return '<span class="badge ' + type + '">' + label + "</span>";
  }

  function chipButton(label, active) {
    return (
      '<button class="chip' +
      (active ? " active" : "") +
      '" type="button" data-filter="' +
      label +
      '">' +
      label +
      "</button>"
    );
  }

  function renderLeadCards() {
    const leadMarkets = state.markets
      .slice()
      .sort(function (a, b) {
        return topScenario(b).probability - topScenario(a).probability;
      })
      .slice(0, 3);

    leadGrid.innerHTML = leadMarkets
      .map(function (market, index) {
        const top = topScenario(market);
        return (
          '<article class="lead-item">' +
          '<span class="lead-rank">0' +
          (index + 1) +
          "</span>" +
          '<p class="lead-kicker">' +
          escapeHtml(market.badges.join(" / ")) +
          " / " +
          escapeHtml(market.category) +
          "</p>" +
          '<h3 class="lead-title">' +
          escapeHtml(market.title) +
          "</h3>" +
          '<p class="lead-note">主情景：' +
          escapeHtml(top.title) +
          "（" +
          top.probability +
          "%）</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function filteredMarkets() {
    const label = state.boardFilter === "重点关注" ? "重点" : "热议";
    return state.markets.filter(function (market) {
      return market.badges.indexOf(label) !== -1;
    });
  }

  function renderMarketCard(market) {
    const top = topScenario(market);
    return (
      '<article class="card market-card">' +
      '<div class="market-top">' +
      '<div class="market-meta">' +
      '<p class="market-category">' +
      escapeHtml(market.category) +
      "</p>" +
      '<h3 class="market-title">' +
      escapeHtml(market.title) +
      "</h3>" +
      '<p class="market-updated">更新：' +
      escapeHtml(market.updatedAt) +
      "</p>" +
      "</div>" +
      '<div class="badges">' +
      market.badges.map(badgeHtml).join("") +
      "</div>" +
      "</div>" +
      '<div class="interpret">' +
      "<p><strong>VIP视角：</strong>" +
      escapeHtml(market.vipView) +
      "</p>" +
      "<p><strong>市场焦点：</strong>当前焦点：" +
      escapeHtml(top.title) +
      "（主赔率" +
      top.probability +
      "%）。" +
      escapeHtml(market.focusTail) +
      "</p>" +
      "<p><strong>关注触发点：</strong>" +
      escapeHtml(market.trigger) +
      "</p>" +
      "</div>" +
      '<div class="scenario-list">' +
      market.scenarios
        .map(function (scenario) {
          return (
            '<div class="scenario">' +
            "<div>" +
            '<p class="scenario-title">' +
            escapeHtml(scenario.title) +
            "</p>" +
            '<p class="scenario-due">到期：' +
            escapeHtml(scenario.due) +
            "</p>" +
            "</div>" +
            '<div class="scenario-right">' +
            '<p class="scenario-prob">' +
            scenario.probability +
            "%</p>" +
            '<p class="scenario-label">情景成立概率</p>' +
            "</div>" +
            "</div>"
          );
        })
        .join("") +
      "</div>" +
      "</article>"
    );
  }

  function renderBoard() {
    tabContent.innerHTML =
      '<div class="card section">' +
      '<div class="chip-row">' +
      chipButton("重点关注", state.boardFilter === "重点关注") +
      chipButton("市场热议", state.boardFilter === "市场热议") +
      "</div>" +
      '<div class="stack">' +
      filteredMarkets()
        .map(renderMarketCard)
        .join("") +
      "</div>" +
      "</div>";

    Array.from(tabContent.querySelectorAll(".chip")).forEach(function (button) {
      button.addEventListener("click", function () {
        state.boardFilter = button.getAttribute("data-filter");
        render();
      });
    });
  }

  function renderTopics() {
    const list = state.markets
      .slice()
      .sort(function (a, b) {
        return topScenario(b).probability - topScenario(a).probability;
      })
      .map(function (market, index) {
        const top = topScenario(market);
        return (
          '<article class="card rank-card">' +
          '<div class="rank-no">TOP ' +
          (index + 1) +
          "</div>" +
          "<div>" +
          '<h3 class="rank-title">' +
          escapeHtml(market.title) +
          "</h3>" +
          '<p class="rank-meta">' +
          escapeHtml(market.category) +
          " · 主概率 " +
          top.probability +
          "%</p>" +
          '<p class="rank-meta">' +
          escapeHtml(top.title) +
          "</p>" +
          "</div>" +
          '<div class="rank-prob">' +
          top.probability +
          "%</div>" +
          "</article>"
        );
      })
      .join("");

    tabContent.innerHTML = '<section class="rank-list">' + list + "</section>";
  }

  function renderVip() {
    const cards = state.markets
      .map(function (market) {
        const top = topScenario(market);
        return (
          '<article class="card vip-card">' +
          "<h3>" +
          escapeHtml(market.title) +
          "</h3>" +
          "<p><strong>VIP视角：</strong>" +
          escapeHtml(market.vipView) +
          "</p>" +
          "<p><strong>市场焦点：</strong>当前焦点：" +
          escapeHtml(top.title) +
          "（主赔率" +
          top.probability +
          "%）。" +
          escapeHtml(market.focusTail) +
          "</p>" +
          "<p><strong>关注触发点：</strong>" +
          escapeHtml(market.trigger) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    tabContent.innerHTML = '<section class="stack">' + cards + "</section>";
  }

  function render() {
    pageTime.textContent = formatNow();
    renderLeadCards();

    tabButtons.forEach(function (button) {
      button.classList.toggle("active", button.getAttribute("data-tab") === state.tab);
    });

    if (state.tab === "board") {
      renderBoard();
      return;
    }

    if (state.tab === "topics") {
      renderTopics();
      return;
    }

    renderVip();
  }

  function refresh() {
    state.countdown = 120;
    updateMarkets();
    countdown.textContent = state.countdown + "s";
    render();
  }

  function tick() {
    state.countdown -= 1;
    if (state.countdown <= 0) {
      refresh();
      return;
    }
    countdown.textContent = state.countdown + "s";
  }

  state.markets.forEach(function (market) {
    market.updatedAt = formatNow();
  });

  tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      state.tab = button.getAttribute("data-tab");
      render();
    });
  });

  refreshBtn.addEventListener("click", refresh);
  countdown.textContent = state.countdown + "s";
  render();
  setInterval(tick, 1000);
})();
