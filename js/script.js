document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu toggle
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const nav = document.querySelector(".nav");

  mobileMenuBtn.addEventListener("click", function () {
    this.classList.toggle("active");
    nav.classList.toggle("active");
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      if (this.classList.contains("open-modal")) return;

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Close mobile menu if open
        mobileMenuBtn.classList.remove("active");
        nav.classList.remove("active");

        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });

  // FAQ accordion
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach((question) => {
    question.addEventListener("click", function () {
      this.classList.toggle("active");
      const answer = this.nextElementSibling;
      answer.classList.toggle("show");
    });
  });

  // Modal
  const modal = document.getElementById("request-modal");
  const openModalButtons = document.querySelectorAll(".open-modal");
  const closeModalButton = document.querySelector(".modal__close");

  openModalButtons.forEach((button) => {
    button.addEventListener("click", function () {
      modal.classList.add("show");
      document.body.style.overflow = "hidden";
    });
  });

  closeModalButton.addEventListener("click", function () {
    modal.classList.remove("show");
    document.body.style.overflow = "";
  });

  window.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.classList.remove("show");
      document.body.style.overflow = "";
    }
  });

  // Form submission
  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Simple form validation
      let isValid = true;
      const inputs = this.querySelectorAll(
        "input[required], textarea[required]"
      );

      inputs.forEach((input) => {
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = "red";
        } else {
          input.style.borderColor = "";
        }
      });

      const checkboxes = this.querySelectorAll(
        "input[type=checkbox][required]"
      );
      checkboxes.forEach((checkbox) => {
        if (!checkbox.checked) {
          isValid = false;
          checkbox.nextElementSibling.style.color = "red";
        } else {
          checkbox.nextElementSibling.style.color = "";
        }
      });

      if (!isValid) {
        alert("Пожалуйста, заполните все обязательные поля правильно.");
        return;
      }

      // Simulate form submission
      alert("Спасибо за вашу заявку! Мы свяжемся с вами в ближайшее время.");

      // Reset form
      this.reset();

      // Close modal if this is a modal form
      if (this.closest(".modal")) {
        modal.classList.remove("show");
        document.body.style.overflow = "";
      }
    });
  });

  // Manual reviews slider
  const reviews = document.querySelectorAll(".review-card");
  const prevBtn = document.querySelector(".reviews__prev");
  const nextBtn = document.querySelector(".reviews__next");
  let currentReview = 0;

  function showReview(index) {
    reviews.forEach((review) => review.classList.remove("active"));
    reviews[index].classList.add("active");
  }

  prevBtn.addEventListener("click", function () {
    currentReview = (currentReview - 1 + reviews.length) % reviews.length;
    showReview(currentReview);
  });

  nextBtn.addEventListener("click", function () {
    currentReview = (currentReview + 1) % reviews.length;
    showReview(currentReview);
  });

  // Initialize first review
  showReview(currentReview);

  // Portfolio filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      // Add active class to clicked button
      this.classList.add("active");

      const filterValue = this.getAttribute("data-filter");

      portfolioItems.forEach((item) => {
        if (
          filterValue === "all" ||
          item.getAttribute("data-category") === filterValue
        ) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // Cost calculator
  const productType = document.getElementById("product-type");
  const printSize = document.getElementById("print-size");
  const colors = document.getElementById("colors");
  const quantity = document.getElementById("quantity");
  const calculatedPrice = document.getElementById("calculated-price");

  // Base prices for different products
  const basePrices = {
    tshirt: 100,
    hoodie: 150,
    bag: 120,
    special: 130,
  };

  // Size multipliers
  const sizeMultipliers = {
    small: 0.8,
    medium: 1,
    large: 1.3,
  };

  // Color multipliers (each additional color adds cost)
  const colorMultipliers = {
    1: 1,
    2: 1.5,
    3: 1.9,
    4: 2.2,
    5: 2.5,
    6: 2.7,
  };

  // Quantity discounts
  function getQuantityDiscount(qty) {
    if (qty >= 100) return 0.7;
    if (qty >= 50) return 0.8;
    if (qty >= 20) return 0.9;
    return 1;
  }

  function calculatePrice() {
    const product = productType.value;
    const size = printSize.value;
    const colorCount = parseInt(colors.value);
    const qty = parseInt(quantity.value);

    // Validate inputs
    if (colorCount < 1) colors.value = 1;
    if (colorCount > 6) colors.value = 6;
    if (qty < 1) quantity.value = 1;

    // Calculate price
    let price =
      basePrices[product] *
      sizeMultipliers[size] *
      (colorMultipliers[colorCount] || 2.7) *
      getQuantityDiscount(qty) *
      qty;

    // Round to nearest 10
    price = Math.round(price / 10) * 10;

    calculatedPrice.textContent = price.toLocaleString();
  }

  // Add event listeners for calculator inputs
  [productType, printSize, colors, quantity].forEach((input) => {
    input.addEventListener("change", calculatePrice);
    input.addEventListener("input", calculatePrice);
  });

  // Initialize calculator
  calculatePrice();

  // Animation on scroll
  function animateOnScroll() {
    const elements = document.querySelectorAll(
      ".service-card, .advantage-card, .process-step, .effect-card"
    );

    elements.forEach((element) => {
      const position = element.getBoundingClientRect();

      // If element is in viewport
      if (position.top < window.innerHeight - 100) {
        element.style.opacity = 1;
        element.style.transform = "translateY(0)";
      }
    });
  }

  // Initialize elements for animation
  const animatedElements = document.querySelectorAll(
    ".service-card, .advantage-card, .process-step, .effect-card"
  );
  animatedElements.forEach((element) => {
    element.style.opacity = 0;
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  });

  // Run on load and scroll
  window.addEventListener("load", animateOnScroll);
  window.addEventListener("scroll", animateOnScroll);

  // Initial check
  animateOnScroll();
});
