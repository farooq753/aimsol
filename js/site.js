(function () {
  var header = document.querySelector(".site-header");
  var menuToggle = document.querySelector(".menu-toggle");
  var mobileNav = document.querySelector(".mobile-nav");
  var drop = document.querySelector(".nav-drop");
  var dropButton = drop ? drop.querySelector("button") : null;
  var pinned = false;
  var hover = false;

  function setDrop(open) {
    if (!drop || !dropButton) return;
    drop.classList.toggle("is-open", open);
    dropButton.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function closeMenus() {
    pinned = false;
    hover = false;
    setDrop(false);
    if (mobileNav) mobileNav.classList.remove("is-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (drop && dropButton) {
    drop.addEventListener("mouseenter", function () {
      hover = true;
      setDrop(true);
    });
    drop.addEventListener("mouseleave", function () {
      hover = false;
      setDrop(pinned);
    });
    dropButton.addEventListener("click", function () {
      pinned = !pinned;
      setDrop(pinned || hover);
    });
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      var open = !mobileNav.classList.contains("is-open");
      mobileNav.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenus();
  });

  document.addEventListener("pointerdown", function (event) {
    if (header && !header.contains(event.target)) closeMenus();
  });

  var reveals = document.querySelectorAll(".reveal");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reveals.forEach(function (node) { node.classList.add("is-visible"); });
  } else if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });
    reveals.forEach(function (node) { observer.observe(node); });
  } else {
    reveals.forEach(function (node) { node.classList.add("is-visible"); });
  }

  var backToTop = document.querySelector(".back-to-top");
  function syncBackToTop() {
    if (!backToTop) return;
    var visible = window.scrollY > 480;
    backToTop.classList.toggle("is-visible", visible);
    document.body.classList.toggle("has-back-to-top", visible);
  }
  window.addEventListener("scroll", syncBackToTop, { passive: true });
  syncBackToTop();
  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  var filters = document.querySelector("[data-filters]");
  if (filters) {
    var cards = document.querySelectorAll("[data-category]");
    var empty = document.querySelector("[data-empty]");
    filters.addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (!button) return;
      var category = button.getAttribute("data-filter");
      filters.querySelectorAll("button").forEach(function (item) {
        item.classList.toggle("is-active", item === button);
        item.setAttribute("aria-selected", item === button ? "true" : "false");
      });
      var shown = 0;
      cards.forEach(function (card) {
        var match = category === "All" || card.getAttribute("data-category") === category;
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  }

  function required(value, label) {
    if (!value || !String(value).trim()) {
      if (label === "Project details") return "Project details are required.";
      if (label === "Service required") return "Select a service.";
      return label + " is required.";
    }
    return "";
  }

  function emailError(value) {
    var missing = required(value, "Email address");
    if (missing) return missing;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim())) return "Enter a valid email address.";
    return "";
  }

  function phoneError(value) {
    var missing = required(value, "Phone number");
    if (missing) return missing;
    var digits = String(value).replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) return "Enter a phone number with 7 to 15 digits.";
    return "";
  }

  function showErrors(form, errors) {
    form.querySelectorAll("[data-error-for]").forEach(function (node) {
      var key = node.getAttribute("data-error-for");
      node.textContent = errors[key] || "";
      var field = form.elements[key];
      if (field) field.setAttribute("aria-invalid", errors[key] ? "true" : "false");
    });
  }

  function bindForm(form, validate, successMessage) {
    if (!form) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = form.querySelector("[data-status]");
      var button = form.querySelector("button[type='submit']");
      var data = {};
      Array.prototype.forEach.call(form.elements, function (field) {
        if (field.name) data[field.name] = field.value;
      });
      if (data.website && String(data.website).trim()) {
        status.hidden = false;
        status.className = "form-status success";
        status.textContent = "No mailbox is connected yet. A successful submission is checked on this website and is not delivered to a real inbox.";
        return;
      }
      var errors = validate(data);
      showErrors(form, errors);
      if (Object.keys(errors).length) {
        status.hidden = false;
        status.className = "form-status error";
        status.textContent = "Please correct the highlighted fields and try again.";
        return;
      }
      if (button) {
        button.disabled = true;
        button.textContent = "Checking details...";
      }
      window.setTimeout(function () {
        status.hidden = false;
        status.className = "form-status success";
        status.textContent = successMessage;
        form.reset();
        showErrors(form, {});
        if (button) {
          button.disabled = false;
          button.textContent = button.getAttribute("data-label");
        }
      }, 250);
    });
  }

  bindForm(document.querySelector("#contact-form"), function (data) {
    var errors = {};
    var name = required(data.name, "Full name");
    var email = emailError(data.email);
    var phone = phoneError(data.phone);
    var message = required(data.message, "Message");
    if (name) errors.name = name;
    if (data.company && data.company.trim().length > 120) errors.company = "Company name is too long.";
    if (email) errors.email = email;
    if (phone) errors.phone = phone;
    if (message) errors.message = message;
    if (data.message && data.message.trim().length > 4000) errors.message = "Message is too long.";
    return errors;
  }, "Your contact details were checked successfully. No mailbox is connected yet, so this message was not sent to a real inbox.");

  var quoteServices = [
    "ATM Maintenance",
    "ATM Sales & Supply",
    "ATM Site Renovation",
    "Cash Handling Machines",
    "Mobile Assembling Unit",
    "Other Services"
  ];

  bindForm(document.querySelector("#quote-form"), function (data) {
    var errors = {};
    var name = required(data.fullName, "Full name");
    var company = required(data.companyName, "Company name");
    var email = emailError(data.email);
    var phone = phoneError(data.phone);
    var location = required(data.projectLocation, "Project location");
    var details = required(data.projectDetails, "Project details");
    var service = required(data.serviceRequired, "Service required");
    if (name) errors.fullName = name;
    if (company) errors.companyName = company;
    if (email) errors.email = email;
    if (phone) errors.phone = phone;
    if (location) errors.projectLocation = location;
    if (details) errors.projectDetails = details;
    if (service) errors.serviceRequired = service;
    else if (quoteServices.indexOf(data.serviceRequired) === -1) errors.serviceRequired = "Select a service from the list.";
    if (data.additionalMessage && data.additionalMessage.trim().length > 4000) errors.additionalMessage = "Additional message is too long.";
    return errors;
  }, "Your quote request was checked successfully. No mailbox is connected yet, so this request was not sent to a real inbox.");
})();
