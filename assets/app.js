/* Tip Now 계산과 화면 조각. 빌드(정적 HTML 생성)와 브라우저가 같은 함수를 쓴다. */
(function (root) {
  var R = root.TIP_RULES;

  function r2(n) { return Math.round(n * 100) / 100; }
  function money(n) { return '$' + r2(n).toFixed(2); }
  function findType(k) { return R.TYPES.filter(function (x) { return x.k === k; })[0] || R.TYPES[0]; }
  function parseBill(s) { var n = parseFloat(String(s || '').replace(/[^0-9.]/g, '')); return isFinite(n) && n > 0 ? n : null; }

  /* 팁 계산: 정액 업종은 기본값, 비율 업종은 세전 금액 × 기본 비율(최소 금액 있으면 적용) */
  function compute(typeKey, billStr) {
    var cur = findType(typeKey), bill = parseBill(billStr), amount = null;
    if (cur.mode === 'flat') amount = cur.def;
    else if (bill !== null) amount = r2(Math.max(cur.min || 0, bill * cur.def / 100));
    return { cur: cur, bill: bill, amount: amount };
  }

  function icon(d) {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"></path></svg>';
  }

  function typeButtons(lang, sel) {
    var t = R.STR[lang];
    return R.TYPES.map(function (x) {
      var on = x.k === sel;
      return '<button type="button" class="type" data-type="' + x.k + '" aria-pressed="' + on + '">' + icon(x.icon) + '<span>' + t.types[x.k] + '</span></button>';
    }).join('');
  }

  function resultHTML(lang, typeKey, billStr) {
    var t = R.STR[lang], c = compute(typeKey, billStr), cur = c.cur;
    var big, sub;
    if (c.amount !== null) {
      big = money(c.amount);
      if (cur.mode === 'flat') sub = t.sugFlat;
      else sub = t.sugPctOf(cur.def, money(c.bill)) + (cur.min && c.amount === cur.min ? ' · ' + t.sugMin(money(cur.min)) : '');
    } else {
      big = cur.def + '%';
      sub = t.sugPctNoBill(cur.def) + (cur.min ? ' · ' + t.sugMin(money(cur.min)) : '') + '. ' + t.sugAddBill;
    }
    var total = (c.amount !== null && c.bill !== null) ? '<p class="total">' + t.totalLine(money(c.bill), money(c.bill + c.amount)) + '</p>' : '';
    return '' +
      '<div class="res-top">' +
        '<div><p class="lbl">' + t.usually + ' · ' + t.types[cur.k] + '</p><p class="range">' + cur.range + '</p></div>' +
        '<span class="must must-' + cur.must + '">' + t.level[cur.must] + '</span>' +
      '</div>' +
      '<div class="sug"><p class="lbl">' + t.sugLabel + '</p><p class="sug-amt">' + big + '</p><p class="sug-sub">' + sub + '</p>' + total + '</div>' +
      '<div class="qa"><p class="lbl">' + t.mustLabel + '</p><p>' + t.must[cur.k] + '</p></div>' +
      '<p class="note">' + icon('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 8v.01') + '<span>' + t.note[cur.note] + '</span></p>';
  }

  root.TipNow = { compute: compute, typeButtons: typeButtons, resultHTML: resultHTML, money: money };

  if (typeof document === 'undefined') return;

  /* ── 브라우저 ── */
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  function init() {
    var lang = document.documentElement.getAttribute('data-lang') === 'ko' ? 'ko' : 'en';
    var t = R.STR[lang];
    var types = document.getElementById('types'), result = document.getElementById('result'), bill = document.getElementById('bill');
    var saved = store('tw_type');
    var state = { type: R.TYPES.some(function (x) { return x.k === saved; }) ? saved : R.DEFAULT_TYPE };

    function paint() {
      types.innerHTML = typeButtons(lang, state.type);
      result.innerHTML = resultHTML(lang, state.type, bill.value);
    }
    types.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-type]');
      if (!b) return;
      state.type = b.getAttribute('data-type');
      store('tw_type', state.type);
      paint();
      var again = types.querySelector('[data-type="' + state.type + '"]');
      if (again) again.focus();
    });
    bill.addEventListener('input', function () {
      var clean = bill.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
      if (clean !== bill.value) bill.value = clean;
      result.innerHTML = resultHTML(lang, state.type, bill.value);
    });
    paint();

    /* 메시지 A/B: ?v=a|b 로 고정, 없으면 처음 방문 때 무작위로 정해 기억 */
    var cfg = root.TIPWELL_CONFIG || {};
    var m = /[?&]v=(a|b)\b/.exec(location.search);
    var variant = m ? m[1] : (store('tw_variant') || (Math.random() < 0.5 ? 'a' : 'b'));
    store('tw_variant', variant);
    var ph = document.getElementById('pitch-h'), pp = document.getElementById('pitch-p');
    ph.textContent = t.pitch[variant].h;
    pp.textContent = t.pitch[variant].p;
    document.documentElement.setAttribute('data-variant', variant);

    /* 출시 알림: 저장할 곳(SIGNUP_ENDPOINT)이 정해지기 전에는 양식을 보여주지 않는다 */
    var form = document.getElementById('signup');
    if (!cfg.SIGNUP_ENDPOINT || !form) return;
    form.hidden = false;
    var status = document.getElementById('signup-status'), email = document.getElementById('email'), btn = form.querySelector('button');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = email.value.trim();
      var trap = form.querySelector('input[name="website"]');
      if (trap && trap.value) { status.textContent = t.signupOk; form.reset(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { status.textContent = t.signupBad; email.focus(); return; }
      btn.disabled = true;
      // Apps Script 웹 앱은 사전 검사(OPTIONS)를 받지 않으므로 text/plain 으로 보낸다
      fetch(cfg.SIGNUP_ENDPOINT, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ email: v, lang: lang, variant: variant, page: location.pathname, at: new Date().toISOString() })
      }).then(function (r) {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      }).then(function (j) {
        if (!j || j.ok !== true) throw new Error('not ok');
        status.textContent = t.signupOk; form.reset();
      }).catch(function () { status.textContent = t.signupErr; })
        .then(function () { btn.disabled = false; });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(typeof window !== 'undefined' ? window : globalThis);
