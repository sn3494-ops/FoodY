// Ementa de hoje: um prato visto de cima. A borda enche com as calorias comidas e o meio diz quantas faltam.
const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
const P = (light, dark) => ({ light, dark });
const GROUND = P("#FFC79B", "#3C1E01"), PLATE = P("#FFF8F2", "#5C3207"), INK = P("#321800", "#FEEFE3"), GRAY = P("#321800D0", "#FEEFE3C4"), ACCENT = P("#A34700", "#FFB578"), TRACK = P("#32180026", "#FEEFE32E");
const APP = "https://claude.ai/artifact/5Y8S2Ss6FbnR7RfytqDdUY";
const DAY = 86400000, OLD = 2 * DAY + 3600000;
const SLOTS = ["b", "a", "l", "j"], NAME = { b: "Pequeno-almoço", a: "Almoço", l: "Lanche", j: "Jantar" }, SHORT = { ...NAME, b: "Manhã" };
const EAT = { b: "Comi o pequeno-almoço", a: "Comi o almoço", l: "Comi o lanche", j: "Comi o jantar" }, UNDO = { b: "Desmarcar o pequeno-almoço", a: "Desmarcar o almoço", l: "Desmarcar o lanche", j: "Desmarcar o jantar" };
const ENDS = { b: 660, a: 960, l: 1110, j: 1440 }; // minutos do dia em que cada refeição deixa de ser a seguinte
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const localOf = (now, zone) => { const p = {}; for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(now))) p[type] = value; return { day: p.year + "-" + p.month + "-" + p.day, min: +p.hour * 60 + +p.minute }; };
const isDay = d => typeof d === "string" && /^\d{4}-\d\d-\d\d$/.test(d);
const sayDay = (d, options) => formatOf("pt-PT", { ...options, timeZone: "UTC" }).format(new Date(d + "T12:00Z"));
const mondayOf = d => { const x = new Date(d + "T12:00Z"); return new Date(x.getTime() - ((x.getUTCDay() + 6) % 7) * DAY).toISOString().slice(0, 10); };
const int = n => String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+$)/g, "\u00A0");
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o }), second = (s, o = {}) => t(s, 13, "regular", { color: GRAY, ...o });

// Tudo o que se mostra hoje, já com o que foi marcado aqui
const view = ctx => {
  const s = ctx.state, { day, min } = localOf(ctx.now, ctx.timeZone), log = s.log[day] ?? {};
  const meals = s.meals.filter(m => m.day === day).map(m => ({ ...m, ate: log[m.slot] ?? m.done }));
  const d = s.days.find(x => x.day === day) ?? { goal: 2000, eaten: 0 };
  const eaten = Math.max(0, d.eaten + meals.reduce((a, m) => a + (m.ate === m.done ? 0 : m.ate ? m.kcal : -m.kcal), 0));
  return { day, meals, goal: d.goal, eaten, left: d.goal - eaten, next: meals.find(m => ENDS[m.slot] > min) ?? meals.at(-1), old: s.at > 0 && ctx.now - s.at >= OLD, buy: s.buyWeek === mondayOf(day) ? s.buyCount : 0 };
};
const facts = m => [m.minutes ? m.minutes + " min" : "", m.kcal ? int(m.kcal) + " kcal" : ""].filter(Boolean).join(" · ");
const age = s => HStack({ spacing: 4, height: 18, maxWidth: "infinity" }, second("Dados:"), Text({ date: s.at, style: "relative", font: 13, color: GRAY, lineLimit: 1, minScale: 0.7, ...LEFT }));

// O prato: círculo claro, com a borda a encher
const plate = (d, w, v, ...mid) => ZStack({ width: d, height: d }, Circle({ fill: PLATE, width: d, height: d }),
  Circle({ stroke: TRACK, lineWidth: w, width: d - w - 6, height: d - w - 6 }),
  v.eaten > 0 ? Circle({ trim: [0, Math.min(1, v.eaten / v.goal)], stroke: ACCENT, lineWidth: w, lineCap: "round", rotation: -90, width: d - w - 6, height: d - w - 6, privacy: true }) : null, mid);
const bigPlate = (d, v, big, small) => plate(d, d > 100 ? 8 : 5, v, VStack({ spacing: 0 }, t(v.left < 0 ? "A mais" : "Faltam", small, "regular", { color: GRAY }),
  t(int(v.left), big, "bold", { contentTransition: "numericText", accentable: true, privacy: true }), t("kcal", small, "regular", { color: GRAY })));
const cart = v => Link(APP, HStack({ spacing: 6, height: 32 }, Icon("shopping-cart", { font: 17, color: INK }), t(v.buy === 1 ? "1 compra" : v.buy + " compras", 13, "semibold")));

const tick = (v, m) => Button({ action: "eat", args: { day: v.day, slot: m.slot } }, ZStack({ align: "leading", width: 32, height: 32, frameAlign: "leading", label: m.ate ? UNDO[m.slot] : EAT[m.slot] },
  m.ate ? ZStack({ width: 24, height: 24 }, Circle({ fill: INK, width: 24, height: 24 }), Icon("check", { font: 17, weight: "bold", color: GROUND })) : Circle({ stroke: INK, lineWidth: 2, width: 24, height: 24 })));
// Nos tamanhos pequenos vem primeiro a refeição seguinte, uma por página
const turned = v => { const i = v.meals.indexOf(v.next); return [...v.meals.slice(i), ...v.meals.slice(0, i)]; };
const rows = (v, h, wide) => { const long = !wide && v.meals.some(m => m.name.length > 29), z = long ? 13 : 15;
  return List({ id: "meals", spacing: 0 }, wide ? Header({ height: 32 }, t("Refeições de hoje", 17, "semibold", LEFT)) : null, v.meals.map(m => HStack({ spacing: 8, height: h, ...LEFT }, tick(v, m),
    VStack({ align: "leading", spacing: !long ? 6 : m.name.length > 34 ? 0 : 5, ...LEFT }, t(m.name, z, "semibold", { lineLimit: long || wide ? 2 : 1, lineGap: 0, ...LEFT, color: m.ate ? GRAY : INK }), t([NAME[m.slot], facts(m)].filter(Boolean).join(" · "), wide ? 15 : 13, "regular", { color: GRAY, ...LEFT }))))); };
const day7 = (ctx, v, h) => { const list = ctx.state.days.filter(d => d.day >= v.day).slice(0, 7), data = list.map(d => ({ x: sayDay(d.day, { weekday: "short" }).slice(0, 3), y: ctx.state.meals.filter(m => m.day === d.day).reduce((a, m) => a + m.kcal, 0) }));
  return VStack({ align: "leading", spacing: 8, ...LEFT }, t("Calorias planeadas por dia", 15, "semibold", LEFT), Chart({ type: "bar", data, color: ACCENT, highlight: 0, goal: v.goal, barWidth: 0.6, barRadius: 4, xAxis: true, yAxis: false, axisColor: INK, height: h, maxWidth: "infinity", label: "Calorias planeadas nos próximos dias", privacy: true })); };
const top = (ctx, v, d) => HStack({ spacing: 16, height: d }, bigPlate(d, v, 28, 15), VStack({ align: "leading", spacing: 6, ...LEFT }, t("Ementa de hoje", 17, "semibold", LEFT),
  v.old ? age(ctx.state) : t(sayDay(v.day, { weekday: "long" }).replace("-feira", "") + ", " + sayDay(v.day, { day: "numeric", month: "long" }), 15, "regular", { color: GRAY, minScale: 0.85, ...LEFT }), t("Objetivo: " + int(v.goal) + " kcal", 15, "regular", { color: GRAY, minScale: 0.85, ...LEFT, privacy: true }), v.buy ? cart(v) : null));

const list = x => (Array.isArray(x) ? x : []), whole = x => (Number.isFinite(x) ? Math.max(0, Math.round(x)) : 0);
widget = {
  layout: 2,
  initialState: { at: 0, meals: [], days: [], buyCount: 0, buyWeek: "", log: {} },
  refreshMinutes: 60,
  async load(ctx) {
    const d = storage.get("data", null), at = d && typeof d.at === "string" ? Date.parse(d.at) : NaN, s = ctx.state;
    s.at = isNaN(at) ? 0 : at;
    s.meals = list(d?.meals).filter((m, i, all) => m && isDay(m.day) && SLOTS.includes(m.slot) && typeof m.name === "string" && m.name.trim() && all.findIndex(x => x?.day === m.day && x.slot === m.slot) === i).slice(0, 28)
      .map(m => ({ day: m.day, slot: m.slot, name: m.name.trim(), kcal: whole(m.kcal), minutes: whole(m.minutes), done: m.done === true }))
      .sort((a, b) => a.day.localeCompare(b.day) || SLOTS.indexOf(a.slot) - SLOTS.indexOf(b.slot));
    s.days = list(d?.days).filter(x => x && isDay(x.day)).slice(0, 7).map(x => ({ day: x.day, goal: whole(x.goal) || 2000, eaten: whole(x.eaten) }));
    s.buyCount = whole(d?.buyCount);
    s.buyWeek = isDay(d?.buyWeek) ? d.buyWeek : "";
  },
  // Muda sozinho à meia-noite e quando passa a hora de cada refeição
  timeline(ctx) {
    const n = new Date(ctx.now), out = [];
    for (let i = 0; i < 3; i++) for (const m of [0, 660, 960, 1110]) out.push(new Date(n.getFullYear(), n.getMonth(), n.getDate() + i, 0, m).getTime() + 1000);
    if (ctx.state.at) out.push(ctx.state.at + OLD);
    return [...new Set(out)].filter(at => at > ctx.now).sort((a, b) => a - b).map(at => ({ at, state: {} }));
  },
  actions: {
    // O botão do Centro de Controlo só marca. No ecrã principal, um segundo toque desmarca.
    async eat(ctx, args) {
      const v = view(ctx), day = args?.day ?? v.day, slot = args?.slot ?? v.next?.slot, m = ctx.state.meals.find(x => x.day === day && x.slot === slot);
      if (!m) return;
      const was = ctx.state.log[day]?.[slot] ?? m.done, log = { ...ctx.state.log, [day]: { ...ctx.state.log[day], [slot]: args?.day ? !was : true } };
      ctx.state.log = Object.fromEntries(Object.entries(log).sort(([a], [b]) => b.localeCompare(a)).slice(0, 14));
    },
  },
  render(ctx) {
    const v = view(ctx), f = ctx.family, s = ctx.state, small = f === "small", m = v.next;
    const root = { containerBackground: { linear: [GROUND, GROUND] }, tint: ACCENT, color: INK, design: "rounded", padding: 4, align: "leading", spacing: 0, ...FULL };
    if (!m) { // sem dados ou sem refeições planeadas
      const d = small ? 44 : f === "medium" ? 116 : 160, dish = plate(d, small ? 5 : 8, { eaten: 0 }, Icon("fork-knife", { font: d > 150 ? 64 : small ? 17 : 48, style: "fill", color: ACCENT, label: "Prato vazio" }));
      const words = [t(s.at ? "Nada planeado" : "Ementa de hoje", small ? 15 : 20, "semibold", { minScale: 0.85, ...LEFT }), s.at && v.old ? age(s) : second(s.at ? "para hoje" : "Chega em breve", { ...LEFT, height: 18 }),
        Link(APP, HStack({ spacing: 6, height: 32 }, t("Abrir a app", 15, "semibold"), Icon("arrow-up-right", { font: 17, color: INK })))];
      return f === "medium" ? HStack({ ...root, align: "center", spacing: 16 }, dish, VStack({ align: "leading", spacing: 4, ...LEFT }, words)) : VStack({ ...root, frameAlign: "leading" }, dish, Spacer({ minLength: 0 }), words);
    }
    if (small) return List({ ...root, id: "meals", padding: { horizontal: 4, bottom: 4 } }, Header({ height: 36 }, VStack({ align: "leading", spacing: 4, ...LEFT }, second(v.old ? "Dados" : v.left < 0 ? "kcal a mais" : "kcal livres", LEFT),
        v.old ? t("antigos", 13, "bold", LEFT) : t(int(v.left), 13, "bold", { contentTransition: "numericText", accentable: true, privacy: true, ...LEFT }))),
      turned(v).map(x => { const z = x.name.length <= 22 ? 17 : 13; return VStack({ align: "leading", spacing: 3, height: ctx.height - 72, ...LEFT }, HStack({ spacing: 8, height: 40 },
        Button({ action: "eat", args: { day: v.day, slot: x.slot } }, ZStack({ width: 40, height: 40, label: x.ate ? UNDO[x.slot] : EAT[x.slot] }, plate(40, 5, v, Icon(x.ate ? "check" : "fork-knife", { font: 17, style: x.ate ? "bold" : "fill", color: INK })))),
        VStack({ align: "leading", spacing: 4, ...LEFT }, second(SHORT[x.slot], LEFT), second(x.ate ? "Comido" : x.minutes ? x.minutes + " min" : "", LEFT))),
        t(x.name, z, "semibold", { lineLimit: z > 13 ? 2 : 3, lineGap: 0, height: 47, ...LEFT, frameAlign: "bottomLeading" })); }));
    if (f === "medium") return HStack({ ...root, align: "top", spacing: 10, padding: { horizontal: 4, bottom: 4 } }, VStack({ align: "center", spacing: 0, width: 52, maxHeight: "infinity", padding: { top: 4 } },
        plate(52, 6, v, Icon("fork-knife", { font: 17, style: "fill", color: INK, label: "Calorias de hoje" })), Spacer({ minLength: 8 }),
        v.buy ? Link(APP, HStack({ spacing: 4, width: 52, height: 32, label: "Compras por fazer" }, Icon("shopping-cart", { font: 17, color: INK }), t(v.buy, 15, "semibold"))) : null),
      List({ id: "meals", spacing: 0 }, Header({ height: 32 }, v.old ? age(s) : t((v.left < 0 ? "A mais " : "Faltam ") + int(v.left) + " kcal", 15, "bold", { contentTransition: "numericText", accentable: true, minScale: 0.8, privacy: true, ...LEFT })),
        turned(v).map(x => { const two = x.name.length > 24; return HStack({ spacing: 4, height: (ctx.height - 68) / 2, ...LEFT }, tick(v, x), VStack({ align: "leading", spacing: 4, ...LEFT },
          t((two && x.name.length < 42 ? SHORT[x.slot] + ": " : "") + x.name, 13, "semibold", { lineLimit: two ? 2 : 1, lineGap: 0, ...LEFT, color: x.ate ? GRAY : INK }), two ? null : second([SHORT[x.slot], facts(x)].filter(Boolean).join(" · "), LEFT))); })));
    if (f === "extraWide") return HStack({ ...root, spacing: 32 }, VStack({ align: "leading", spacing: 16, ...FULL }, top(ctx, v, 128), day7(ctx, v, 144)), VStack({ ...FULL }, rows(v, 71, true)));
    if (f === "extraLarge") return VStack({ ...root, spacing: 12 }, top(ctx, v, 122), VStack({ height: 4 * 52, maxWidth: "infinity" }, rows(v, 52)), day7(ctx, v, 134));
    return VStack({ ...root, spacing: 10 }, top(ctx, v, 112), rows(v, 49));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const v = view(ctx); return v.next ? Gauge({ value: Math.min(v.eaten, v.goal), max: v.goal, valueLabel: int(v.left), label: "Calorias por comer", style: "circularCapacity", privacy: true }) : Icon("fork-knife", { font: 28, style: "fill", label: "Ementa de hoje" }); },
    rectangular: ctx => { const v = view(ctx), m = v.next; return VStack({ align: "leading", spacing: 0, ...LEFT }, t(m ? [SHORT[m.slot], m.minutes ? m.minutes + " min" : ""].filter(Boolean).join(" · ") : "Ementa de hoje", 15, "semibold", { color: undefined }), Text(m ? m.name : "Nada planeado", { font: 15, lineLimit: 1, minScale: 0.6 }), m ? Text((v.left < 0 ? "A mais " : "Faltam ") + int(v.left) + " kcal", { font: 15, color: "secondary", lineLimit: 1, privacy: true }) : null); },
    inline: ctx => { const v = view(ctx); return v.next ? Text((v.left < 0 ? "A mais " : "Faltam ") + int(v.left) + " kcal", { privacy: true }) : Text("Ementa: nada hoje"); },
  },
  control: ctx => { const v = view(ctx); return { title: "Já comi", value: v.next ? (v.left < 0 ? "A mais " : "Faltam ") + int(v.left) : "Sem plano", icon: "fork-knife", action: "eat", privacy: true }; },
};
