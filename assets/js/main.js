/* ============================================================
   MINDSENCE — scripts du site
   Aucune dépendance externe, aucun cookie, aucun tracker.
   ============================================================ */
(function () {
  "use strict";

  /* ----------------------------------------------------------
     CONFIGURATION DU FORMULAIRE DE CONTACT
     ------------------------------------------------------------
     Un site statique ne peut pas envoyer d'e-mail tout seul :
     il faut un service qui relaie le message vers ta boîte mail.

     1) Web3Forms  — https://web3forms.com  (gratuit, aucun compte :
        tu saisis ton e-mail, tu reçois une clé d'accès)
          provider: "web3forms"  +  web3formsKey: "ta-cle"

     2) Formspree  — https://formspree.io   (gratuit, 50 envois/mois)
          provider: "formspree"  +  formspreeId: "xxxxxxxx"
          (l'identifiant se trouve dans l'URL du endpoint fourni)

     Tant que provider vaut "none", le formulaire reste utilisable :
     il ouvre le client mail du visiteur avec le message pré-rempli.
     ---------------------------------------------------------- */
  var CONTACT = {
    provider: "none",                 // "web3forms" | "formspree" | "none"
    web3formsKey: "",
    formspreeId: "",
    email: "contact@mindsence.fr"     // TODO : remplacer par ton adresse réelle
  };

  var $  = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- 1. Menu mobile ---------- */
  var burger = $(".burger");
  var nav = $("#site-nav");

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });

    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        burger.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        burger.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        burger.focus();
      }
    });
  }

  /* ---------- 2. Ombre de l'en-tête au défilement ---------- */
  var header = $(".header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- 3. Apparition progressive des blocs ---------- */
  var reveals = $$("[data-reveal]");

  function revealAll() {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  if (reveals.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });

      // Filet de sécurité : les blocs animés démarrent à opacity 0. Dans les rares
      // environnements où l'observateur ne se déclenche pas (webviews, moteurs de rendu
      // sans composition), le contenu resterait invisible. On surveille un élément
      // toujours visible : si son callback n'arrive pas, on affiche tout.
      var ioAlive = false;
      var probe = new IntersectionObserver(function () {
        ioAlive = true;
        probe.disconnect();
      });
      probe.observe(document.body);

      window.setTimeout(function () {
        if (!ioAlive) {
          io.disconnect();
          revealAll();
        }
      }, 1200);
    } else {
      revealAll();
    }
  }

  /* ---------- 4. Lien de navigation actif ---------- */
  var sections = $$("section[id]");
  var navLinks = $$('#site-nav a[href^="#"]');
  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- 5. Année courante dans le pied de page ---------- */
  $$("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- 6. Formulaire de contact ---------- */
  var form = $("#contact-form");
  if (!form) return;

  var status = $("#form-status");
  var submitBtn = form.querySelector('button[type="submit"]');
  var submitLabel = submitBtn ? submitBtn.textContent : "";
  var t = form.dataset.lang === "en"
    ? {
        sending: "Sending…",
        ok: "Thank you — your message has been sent. I will get back to you within one business day.",
        error: "The message could not be sent. Please write directly to ",
        mailto: "Your e-mail client is opening with the message pre-filled. If nothing happens, write to "
      }
    : {
        sending: "Envoi en cours…",
        ok: "Merci — votre message a bien été envoyé. Je vous réponds sous un jour ouvré.",
        error: "L'envoi a échoué. Vous pouvez écrire directement à ",
        mailto: "Votre logiciel de messagerie s'ouvre avec le message pré-rempli. Si rien ne se passe, écrivez à "
      };

  function show(kind, html) {
    if (!status) return;
    status.className = "form-status is-visible " + (kind === "ok" ? "is-ok" : "is-error");
    status.innerHTML = html;
    status.setAttribute("role", kind === "ok" ? "status" : "alert");
  }

  function mailLink() {
    return '<a href="mailto:' + CONTACT.email + '">' + CONTACT.email + "</a>.";
  }

  function endpoint() {
    if (CONTACT.provider === "web3forms" && CONTACT.web3formsKey) return "https://api.web3forms.com/submit";
    if (CONTACT.provider === "formspree" && CONTACT.formspreeId) return "https://formspree.io/f/" + CONTACT.formspreeId;
    return null;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Piège à robots : rempli uniquement par un script automatisé.
    if (form.querySelector('input[name="_gotcha"]').value) return;

    var data = new FormData(form);
    var url = endpoint();

    // Repli sans service tiers : ouverture du client mail.
    if (!url) {
      var body = [
        (form.dataset.lang === "en" ? "Name" : "Nom") + " : " + (data.get("name") || ""),
        (form.dataset.lang === "en" ? "Company" : "Société") + " : " + (data.get("company") || ""),
        "E-mail : " + (data.get("email") || ""),
        (form.dataset.lang === "en" ? "Topic" : "Sujet") + " : " + (data.get("subject") || ""),
        "",
        data.get("message") || ""
      ].join("\n");

      window.location.href = "mailto:" + CONTACT.email +
        "?subject=" + encodeURIComponent("[mindsence.fr] " + (data.get("subject") || "Contact")) +
        "&body=" + encodeURIComponent(body);

      show("ok", t.mailto + mailLink());
      return;
    }

    if (CONTACT.provider === "web3forms") data.append("access_key", CONTACT.web3formsKey);

    if (submitBtn) {
      submitBtn.dataset.loading = "true";
      submitBtn.textContent = t.sending;
    }

    fetch(url, { method: "POST", body: data, headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json().catch(function () { return {}; });
      })
      .then(function (json) {
        if (json && json.success === false) throw new Error(json.message || "rejected");
        form.reset();
        show("ok", t.ok);
      })
      .catch(function () {
        show("error", t.error + mailLink());
      })
      .finally(function () {
        if (submitBtn) {
          delete submitBtn.dataset.loading;
          submitBtn.textContent = submitLabel;
        }
      });
  });
})();
