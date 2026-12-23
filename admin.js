(function () {
  const CFG = typeof STUDIO_CONFIG !== "undefined" ? STUDIO_CONFIG : window.STUDIO_CONFIG;
  if (!CFG) return;

  const KEYS = CFG.storageKeys;
  const AUTH_KEY = "make_me_bright_stavropol_admin_auth";
  const PIN = (CFG.owner && CFG.owner.pin) || "1234";
  const $ = (id) => document.getElementById(id);

  let orders = [];
  let menu = [];

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getServiceCategories() {
    return (CFG.categories || []).filter((c) => c.id !== "all");
  }

  function populateNewCategorySelect() {
    const sel = $("newCat");
    if (!sel) return;
    sel.innerHTML = getServiceCategories()
      .map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`)
      .join("");
  }

  async function loadAll() {
    try {
      const r = await fetch("./api.php?action=get_orders", {
        cache: "no-store",
        headers: { "X-Manager-Pin": PIN },
      });
      if (r.ok) {
        const d = await r.json();
        const list = Array.isArray(d) ? d : Array.isArray(d && d.orders) ? d.orders : null;
        if (list) orders = list;
      }
    } catch (_) {}
    if (!orders.length) {
      try {
        orders = JSON.parse(localStorage.getItem(KEYS.orders) || "[]");
      } catch (_) {
        orders = [];
      }
    }

    try {
      const r = await fetch("./api.php?action=get_menu", { cache: "no-store" });
      if (r.ok) {
        const d = await r.json();
        const list = Array.isArray(d)
          ? d
          : Array.isArray(d && d.menu)
            ? d.menu
            : Array.isArray(d && d.items)
              ? d.items
              : null;
        if (list && list.length) menu = list;
      }
    } catch (_) {}
    if (!menu.length) {
      try {
        const local = JSON.parse(localStorage.getItem(KEYS.menu) || "null");
        menu = Array.isArray(local) && local.length ? local : JSON.parse(JSON.stringify(CFG.services));
      } catch (_) {
        menu = JSON.parse(JSON.stringify(CFG.services));
      }
    }

    try {
      const bot = JSON.parse(localStorage.getItem(KEYS.bot) || "{}");
      if ($("botToken")) $("botToken").value = bot.token || "";
      if ($("botChatId")) $("botChatId").value = bot.chatId || "";
    } catch (_) {}

    renderOrders();
    renderMenu();
  }

  async function persistMenu() {
    try {
      localStorage.setItem(KEYS.menu, JSON.stringify(menu));
    } catch (_) {}
    try {
      await fetch("./api.php?action=save_menu", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Manager-Pin": PIN,
        },
        body: JSON.stringify({ menu }),
      });
    } catch (_) {}
  }

  async function persistOrders() {
    try {
      localStorage.setItem(KEYS.orders, JSON.stringify(orders));
    } catch (_) {}
    try {
      await fetch("./api.php?action=update_orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Manager-Pin": PIN,
        },
        body: JSON.stringify({ orders }),
      });
    } catch (_) {}
  }

  function renderOrders() {
    const box = $("ordersList");
    if (!box) return;
    if (!orders.length) {
      box.innerHTML = `<div class="card"><div class="muted">Заявок пока нет. Новые заявки с сайта появятся здесь автоматически.</div></div>`;
      return;
    }

    box.innerHTML = orders
      .map(
        (o, idx) => `
      <div class="card">
        <div class="card-head">
          <div>
            <strong>${esc(o.id || "Заявка")}</strong> · ${esc(o.name)} · <a href="tel:${esc(o.phone)}" style="color:var(--accent)">${esc(o.phone)}</a>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <select data-order-status="${idx}" style="width:auto;">
              <option value="new" ${o.status === "new" ? "selected" : ""}>Новая</option>
              <option value="confirmed" ${o.status === "confirmed" ? "selected" : ""}>Подтверждена</option>
              <option value="done" ${o.status === "done" ? "selected" : ""}>Выполнена</option>
            </select>
            <button type="button" class="btn btn-danger" data-del-order="${idx}">Удалить</button>
          </div>
        </div>
        ${o.time ? `<div>Время: ${esc(o.time)}</div>` : ""}
        ${o.items && o.items.length ? `<div>Услуги: ${o.items.map((i) => esc(i.name)).join(", ")}</div>` : ""}
        ${o.comment ? `<div class="muted">Комментарий: ${esc(o.comment)}</div>` : ""}
      </div>
    `
      )
      .join("");

    box.querySelectorAll("[data-order-status]").forEach((sel) => {
      sel.addEventListener("change", () => {
        orders[Number(sel.getAttribute("data-order-status"))].status = sel.value;
        persistOrders();
      });
    });

    box.querySelectorAll("[data-del-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        orders.splice(Number(btn.getAttribute("data-del-order")), 1);
        persistOrders();
        renderOrders();
      });
    });
  }

  function renderMenu() {
    const box = $("menuEditor");
    if (!box) return;
    const cats = getServiceCategories();

    box.innerHTML = menu
      .map(
        (s, idx) => `
      <div class="service-row">
        <input class="input" data-edit-name="${idx}" value="${esc(s.name)}" />
        <select data-edit-cat="${idx}">
          ${cats
            .map(
              (c) => `<option value="${esc(c.id)}" ${s.category === c.id ? "selected" : ""}>${esc(c.label)}</option>`
            )
            .join("")}
        </select>
        <input type="number" min="0" class="input" data-edit-price="${idx}" value="${s.price ?? ""}" placeholder="По запросу" />
        <label style="display:flex;align-items:center;gap:6px;font-size:12px;">
          <input type="checkbox" data-edit-avail="${idx}" ${s.available !== false ? "checked" : ""} /> Активна
        </label>
        <button type="button" class="btn btn-danger" data-del-svc="${idx}">Удалить</button>
      </div>
    `
      )
      .join("");

    box.querySelectorAll("[data-edit-name]").forEach((el) => {
      el.addEventListener("change", () => {
        menu[Number(el.getAttribute("data-edit-name"))].name = el.value.trim();
        persistMenu();
      });
    });
    box.querySelectorAll("[data-edit-cat]").forEach((el) => {
      el.addEventListener("change", () => {
        menu[Number(el.getAttribute("data-edit-cat"))].category = el.value;
        persistMenu();
      });
    });
    box.querySelectorAll("[data-edit-price]").forEach((el) => {
      el.addEventListener("change", () => {
        const v = el.value.trim();
        const num = v === "" ? null : Number(v);
        const item = menu[Number(el.getAttribute("data-edit-price"))];
        item.price = Number.isFinite(num) && num >= 0 ? num : null;
        persistMenu();
      });
    });
    box.querySelectorAll("[data-edit-avail]").forEach((el) => {
      el.addEventListener("change", () => {
        menu[Number(el.getAttribute("data-edit-avail"))].available = el.checked;
        persistMenu();
      });
    });
    box.querySelectorAll("[data-del-svc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        menu.splice(Number(btn.getAttribute("data-del-svc")), 1);
        persistMenu();
        renderMenu();
      });
    });
  }

  function showAdmin() {
    $("pinScreen").hidden = true;
    $("adminApp").hidden = false;
    populateNewCategorySelect();
    loadAll();
  }

  $("pinForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (($("pinInput").value || "").trim() === PIN) {
      sessionStorage.setItem(AUTH_KEY, "1");
      $("pinErr").hidden = true;
      showAdmin();
    } else {
      $("pinErr").hidden = false;
    }
  });

  $("logoutBtn").addEventListener("click", () => {
    sessionStorage.removeItem(AUTH_KEY);
    location.reload();
  });

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("is-active"));
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("is-active"));
      tab.classList.add("is-active");
      const target = $("tab-" + tab.getAttribute("data-tab"));
      if (target) target.classList.add("is-active");
    });
  });

  $("addServiceForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("newName").value.trim();
    if (!name) return;
    const rawPrice = $("newPrice").value.trim();
    const numPrice = rawPrice === "" ? null : Number(rawPrice);
    menu.push({
      id: "svc-" + Date.now().toString(36),
      name,
      category: $("newCat").value,
      price: Number.isFinite(numPrice) && numPrice >= 0 ? numPrice : null,
      priceFrom: false,
      available: true,
    });
    $("newName").value = "";
    $("newPrice").value = "";
    persistMenu();
    renderMenu();
  });

  $("botForm").addEventListener("submit", (e) => {
    e.preventDefault();
    localStorage.setItem(
      KEYS.bot,
      JSON.stringify({
        token: $("botToken").value.trim(),
        chatId: $("botChatId").value.trim(),
      })
    );
    $("botSaved").hidden = false;
    setTimeout(() => {
      $("botSaved").hidden = true;
    }, 2000);
  });

  if (sessionStorage.getItem(AUTH_KEY) === "1") {
    showAdmin();
  }
})();
