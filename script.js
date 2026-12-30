(function () {
  "use strict";

  var buttons = {
    monthly: document.getElementById("monthly"),
    yearly: document.getElementById("yearly")
  };

  var toggleGroup = document.querySelector(".billing-toggle");
  var statusEl = document.getElementById("billing-status");
  var cards = document.querySelectorAll(".card");
  var dialog = document.getElementById("plan-dialog");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogDesc = document.getElementById("dialog-desc");
  var dialogPlanName = document.getElementById("dialog-plan-name");
  var dialogCycle = document.getElementById("dialog-cycle");
  var dialogPrice = document.getElementById("dialog-price");

  var formatter = new Intl.NumberFormat("en-IN");
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var currentPeriod = "monthly";

  function formatAmount(value) {
    return formatter.format(Number(value));
  }

  function updateCardPricing(card, period, animate) {
    var priceEl = card.querySelector(".price");
    var unitEl = card.querySelector(".unit");
    var metaEl = card.querySelector("[data-meta]");

    var rawMonthly = Number(priceEl.dataset.monthly);
    var rawYearly = Number(priceEl.dataset.yearly);
    var activeRaw = period === "monthly" ? rawMonthly : rawYearly;

    priceEl.textContent = formatAmount(activeRaw);
    unitEl.textContent = period === "monthly" ? "per month" : "per year";

    if (animate && !prefersReducedMotion.matches) {
      priceEl.classList.remove("is-updating");
      // Trigger reflow so the CSS animation replays cleanly
      void priceEl.offsetWidth;
      priceEl.classList.add("is-updating");
    }

    if (metaEl) {
      if (period === "yearly") {
        var yearlyFullCost = rawMonthly * 12;
        var savings = yearlyFullCost - rawYearly;
        var monthlyEquivalent = Math.round(rawYearly / 12);
        metaEl.textContent =
          "Equivalent to ₹" +
          formatAmount(monthlyEquivalent) +
          "/mo — save ₹" +
          formatAmount(savings) +
          "/yr";
        metaEl.classList.remove("is-neutral");
      } else {
        metaEl.textContent =
          "Or ₹" + formatAmount(rawYearly) + "/yr billed annually";
        metaEl.classList.add("is-neutral");
      }
    }
  }

  function setPeriod(period, animate) {
    currentPeriod = period;

    if (toggleGroup) {
      toggleGroup.dataset.active = period;
    }

    cards.forEach(function (card) {
      updateCardPricing(card, period, animate);
    });

    Object.keys(buttons).forEach(function (key) {
      var isActive = key === period;
      buttons[key].setAttribute("aria-pressed", String(isActive));
      buttons[key].classList.toggle("active", isActive);
    });

    if (statusEl) {
      statusEl.textContent =
        period === "monthly"
          ? "Showing monthly billing prices."
          : "Showing yearly billing prices — 20% off every plan.";
    }
  }

  function openPlanDialog(planName) {
    var card = document.querySelector('.card[data-plan="' + planName + '"]');
    if (!card || !dialog) return;

    var priceEl = card.querySelector(".price");
    var rawAmount = priceEl.dataset[currentPeriod];
    var cycleLabel = currentPeriod === "monthly" ? "Monthly" : "Yearly";
    var unitLabel = currentPeriod === "monthly" ? "month" : "year";

    dialogTitle.textContent = "You selected the " + planName + " plan";
    dialogDesc.textContent =
      "This is a demo preview. In a production app, this step would take you to checkout or workspace setup.";
    dialogPlanName.textContent = planName;
    dialogCycle.textContent = cycleLabel;
    dialogPrice.textContent = "₹" + formatAmount(rawAmount) + " / " + unitLabel;

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  }

  buttons.monthly.addEventListener("click", function () {
    if (currentPeriod !== "monthly") {
      setPeriod("monthly", true);
    }
  });

  buttons.yearly.addEventListener("click", function () {
    if (currentPeriod !== "yearly") {
      setPeriod("yearly", true);
    }
  });

  document.querySelectorAll("[data-select-plan]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openPlanDialog(btn.dataset.selectPlan);
    });
  });

  if (dialog) {
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        dialog.close("cancel");
      }
    });
  }

  // Initialize from HTML attributes on load
  setPeriod("monthly", false);
})();
