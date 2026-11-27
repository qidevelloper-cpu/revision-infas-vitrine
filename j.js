/* =====================================================================
   LES J DE PRÉPARATION AU D.E — commun à l'accueil (bloc + fenêtre par matière) et à la page /j/
   Données : liens-j.json publié avec l'appli (lu en direct), sinon la copie de secours liens-j-secours.json.
   Chaque sujet : t (titre en majuscules), n (questions), l (lien qui ouvre le sujet dans l'appli), d (date d'ajout).
   ===================================================================== */
(function(){
  var R = window.REGLAGES || {};
  var APPLI = (typeof R.adresseAppli === "string" && R.adresseAppli.trim()) || "https://qidevelloper-cpu.github.io/daniel-noufe-revision-infas/";
  if (APPLI.slice(-1) !== "/" && !/\.html?$/.test(APPLI)) APPLI += "/";
  var RACINE = window.J_RACINE || "";               /* "../" depuis la page /j/ */
  var NOUVEAU_JOURS = 7;

  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function sansAccent(s){ return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  var VIA = document.getElementById("page-j") ? "page-j" : "accueil-j";
  /* lien du J vers l'appli, marqué ?src=vitrine&via=… (compté au tableau de bord) ; le lien partagé sur WhatsApp : via=partage-j */
  function lien(s, base, via){ var u = (base && s.l.indexOf(base) === 0) ? APPLI + s.l.slice(base.length) : s.l;
    return u + (u.indexOf("?") < 0 ? "?" : "&") + "src=vitrine&via=" + (via || VIA); }
  function estNouveau(s){ if (!s.d) return false; var j = (Date.now() - new Date(s.d + "T12:00:00").getTime()) / 864e5; return j >= -1 && j < NOUVEAU_JOURS; }
  /* titre court dans une matière : « J PÉDIATRIE · PRÉPA D.E J7 (SF3) » → « J7 (SF3) » ; mentions « identiques » en rouge */
  function titreHTML(s, mat){
    var t = s.t.replace(/ · AUXILIAIRES$/, "");
    if (mat) t = t.replace(" · " + mat.toUpperCase(), "");
    if (/^J [^·]+ · /.test(t)) t = t.replace(/^J [^·]+ · /, "").replace(/^PRÉPA D\.E /, "").replace(/^· /, "");
    if (/^DU /.test(t)) t = "J " + t;
    var p = t.split(" · ");
    return p.map(function(x, i){
      if (i === 0) return esc(x);
      if (/IDENTIQUE/.test(x)) return '<span class="j-id">' + esc(x) + "</span>";
      return '<span class="j-note">' + esc(x) + "</span>";
    }).join(" · ");
  }
  function msgPartage(s, url){ return "🎯 " + s.t + "\n📋 " + s.n + " questions corrigées et expliquées\n👉 Touche ce lien pour le faire dans Révision INFAS : " + url; }
  function partager(s, url){
    var txt = msgPartage(s, url);
    if (navigator.share) { navigator.share({title: s.t, text: txt}).catch(function(){}); return; }
    window.open("https://wa.me/?text=" + encodeURIComponent(txt), "_blank", "noopener");
  }
  function ligne(s, base, mat){
    var url = lien(s, base), urlp = lien(s, base, "partage-j");
    return '<div class="j-suj"><div class="j-txt"><div class="j-t">' + (estNouveau(s) ? '<span class="j-new">🆕</span> ' : "") + titreHTML(s, mat) +
      '</div><div class="j-n">' + s.n + ' questions</div></div>' +
      '<a class="j-part" href="https://wa.me/?text=' + encodeURIComponent(msgPartage(s, urlp)) + '" target="_blank" rel="noopener" data-part aria-label="Partager ' + esc(s.t) + ' sur WhatsApp">📤</a>' +
      '<a class="j-go" href="' + esc(url) + '" target="_blank" rel="noopener">Faire →</a></div>';
  }
  function brancherPartage(racine, sujets, base){
    racine.querySelectorAll("[data-part]").forEach(function(a, i){
      a.addEventListener("click", function(e){ if (!navigator.share) return; e.preventDefault(); partager(sujets[i], lien(sujets[i], base, "partage-j")); });
    });
  }
  function nbSujets(g){ return g.matieres.reduce(function(n, m){ return n + m.sujets.length; }, 0); }
  function nbNouveaux(m){ return m.sujets.filter(estNouveau).length; }

  /* ---------- chargement ---------- */
  function charger(){
    function secours(){ return fetch(RACINE + "liens-j-secours.json").then(function(r){ return r.json(); }); }
    return fetch(APPLI + "liens-j.json", {cache: "no-store"}).then(function(r){ if (!r.ok) throw 0; return r.json(); })
      .then(function(d){ if (!d || !d.groupes || !nbSujets(d.groupes[0])) throw 0; return d; })
      .catch(secours);
  }

  /* ---------- fenêtre par matière (accueil) ---------- */
  var feuille = null;
  function ouvrirMatiere(g, m, base){
    fermer();
    feuille = document.createElement("div"); feuille.className = "j-fond";
    feuille.innerHTML = '<div class="j-feuille" role="dialog" aria-modal="true" aria-label="' + esc(m.nom) + '"><div class="j-poignee"></div>' +
      '<button class="j-fermer" aria-label="Fermer">✕</button><div class="j-ftete"><span class="j-sur">🎯 ' + esc(g.nom) + '</span>' +
      '<h3>' + esc(m.emo) + " " + esc(m.nom.toUpperCase()) + " · " + m.sujets.length + " J</h3></div>" +
      '<div class="j-liste">' + m.sujets.map(function(s){ return ligne(s, base, m.nom); }).join("") + "</div>" +
      '<a class="j-tous" href="' + RACINE + 'j/' + (g.id === "aux" ? "#aux" : "") + '">Voir tous les J →</a></div>';
    document.body.appendChild(feuille); document.body.style.overflow = "hidden";
    brancherPartage(feuille, m.sujets, base);
    requestAnimationFrame(function(){ feuille.classList.add("ouvert"); });
    feuille.addEventListener("click", function(e){ if (e.target === feuille) fermer(); });
    feuille.querySelector(".j-fermer").addEventListener("click", fermer);
    feuille.querySelector(".j-fermer").focus();
  }
  function fermer(){ if (!feuille) return; var f = feuille; feuille = null; document.body.style.overflow = ""; f.classList.remove("ouvert"); setTimeout(function(){ f.remove(); }, 260); }
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") fermer(); });

  /* ---------- bloc de l'accueil ---------- */
  function blocAccueil(el, d){
    var ide = d.groupes[0], aux = d.groupes[1], total = nbSujets(ide) + (aux ? nbSujets(aux) : 0);
    var nb = el.querySelector("[data-j-total]"); if (nb) nb.textContent = total;
    var h = ide.matieres.map(function(m, i){
      var nn = nbNouveaux(m);
      return '<button class="j-tuile" data-g="0" data-m="' + i + '"><span class="j-emo">' + esc(m.emo) + '</span><b>' + esc(m.nom.toUpperCase()) +
        '</b><span class="j-nb">' + m.sujets.length + " J →</span>" + (nn ? '<span class="j-pastille">🆕 ' + nn + "</span>" : "") + "</button>";
    }).join("");
    if (aux && aux.matieres.length) {
      var na = aux.matieres.reduce(function(n, m){ return n + nbNouveaux(m); }, 0);
      h += '<a class="j-tuile j-aux" href="' + RACINE + 'j/#aux"><span class="j-emo">🧑🏾‍⚕️</span><span><b>AUXILIAIRES DE SANTÉ</b><span class="j-nb">' + nbSujets(aux) + " J · " + aux.matieres.length + " matières →</span></span>" +
        (na ? '<span class="j-pastille">🆕 ' + na + "</span>" : "") + "</a>";
    }
    el.querySelector(".j-tuiles").innerHTML = h;
    el.querySelectorAll("button.j-tuile").forEach(function(b){
      b.addEventListener("click", function(){ var g = d.groupes[+b.dataset.g]; ouvrirMatiere(g, g.matieres[+b.dataset.m], d.base); });
    });
  }

  /* ---------- page /j/ ---------- */
  function pageJ(el, d){
    var grp = location.hash === "#aux" ? 1 : 0, q = "", ouverts = {}, tout = {};
    var onglets = el.querySelector(".j-onglets"), liste = el.querySelector(".j-mats"), champ = el.querySelector(".j-cherche");
    var tot = el.querySelector("[data-j-total]"); if (tot) tot.textContent = d.groupes.reduce(function(n, g){ return n + nbSujets(g); }, 0);
    function rendreOnglets(){
      onglets.innerHTML = d.groupes.map(function(g, i){
        return '<button role="tab" aria-selected="' + (i === grp) + '" data-i="' + i + '">' + esc(g.nom) + " · " + nbSujets(g) + "</button>";
      }).join("");
      onglets.querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){
        grp = +b.dataset.i; history.replaceState(null, "", grp ? "#aux" : location.pathname); rendreOnglets(); rendre(); }); });
    }
    function rendre(){
      var g = d.groupes[grp], mots = sansAccent(q).split(/\s+/).filter(Boolean), h = "", trouves = 0;
      g.matieres.forEach(function(m, i){
        var cle = grp + ":" + i;
        var L = m.sujets.filter(function(s){ var x = sansAccent(s.t + " " + m.nom); return mots.every(function(w){ return x.indexOf(w) >= 0; }); });
        if (mots.length && !L.length) return;
        trouves += L.length;
        var ouvert = mots.length || ouverts[cle] || (ouverts[cle] === undefined && i === 0);
        var vis = (mots.length || tout[cle]) ? L : L.slice(0, 4), nn = nbNouveaux(m);
        h += '<div class="j-mat' + (ouvert ? " ouvert" : "") + '"><button class="j-mtete" data-c="' + cle + '" aria-expanded="' + !!ouvert + '"><span class="j-emo">' + esc(m.emo) + "</span><b>" +
          esc(m.nom.toUpperCase()) + "</b>" + (nn ? '<span class="j-pastille">🆕 ' + nn + "</span>" : "") + '<span class="j-compte">' + (mots.length ? L.length + " / " : "") + m.sujets.length + " J</span></button>";
        if (ouvert) {
          h += '<div class="j-liste" data-l="' + cle + '">' + vis.map(function(s){ return ligne(s, d.base, m.nom); }).join("") + "</div>";
          if (vis.length < L.length) h += '<button class="j-plus" data-c="' + cle + '">Voir les ' + (L.length - vis.length) + " autres ▾</button>";
          liste._vis = liste._vis || {}; liste._vis[cle] = vis;
        }
        h += "</div>";
      });
      liste.innerHTML = h || '<p class="j-vide">Aucun J ne correspond à « ' + esc(q) + " ». Essaie « J7 » ou « pédiatrie ».</p>";
      liste.querySelectorAll(".j-mtete").forEach(function(b){ b.addEventListener("click", function(){
        var c = b.dataset.c, o = b.getAttribute("aria-expanded") === "true"; ouverts[c] = !o; rendre(); }); });
      liste.querySelectorAll(".j-plus").forEach(function(b){ b.addEventListener("click", function(){ tout[b.dataset.c] = true; rendre(); }); });
      liste.querySelectorAll(".j-liste").forEach(function(l){ brancherPartage(l, liste._vis[l.dataset.l], d.base); });
    }
    champ.addEventListener("input", function(){ q = champ.value.trim(); rendre(); });
    window.addEventListener("hashchange", function(){ grp = location.hash === "#aux" ? 1 : 0; rendreOnglets(); rendre(); });
    rendreOnglets(); rendre();
  }

  var bloc = document.getElementById("les-j"), page = document.getElementById("page-j");
  if (!bloc && !page) return;
  charger().then(function(d){
    if (bloc) blocAccueil(bloc, d);
    if (page) pageJ(page, d);
  }).catch(function(){ if (bloc) bloc.style.display = "none"; if (page) page.querySelector(".j-mats").innerHTML = '<p class="j-vide">Liste indisponible pour le moment. <a href="' + esc(APPLI) + '">Ouvre l’appli</a> : les J sont dans « Préparation D.E (J) ».</p>'; });
})();
