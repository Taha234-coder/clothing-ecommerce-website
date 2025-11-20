// // ================== HERO SLIDER ==================
// const slides = document.querySelectorAll(".hero-slide");
// let currentSlide = 0;

// if (slides.length > 0) {
//   function showSlide(index) {
//     slides.forEach((slide, i) => {
//       slide.classList.toggle("active", i === index);
//     });
//     currentSlide = index;
//   }

//   function nextSlide() {
//     currentSlide = (currentSlide + 1) % slides.length;
//     showSlide(currentSlide);
//   }

//   const nextBtn = document.querySelector(".next");
//   const prevBtn = document.querySelector(".prev");

//   if (nextBtn) nextBtn.addEventListener("click", nextSlide);
//   if (prevBtn) prevBtn.addEventListener("click", () => {
//     const prev = (currentSlide - 1 + slides.length) % slides.length;
//     showSlide(prev);
//   });

//   setInterval(nextSlide, 5000);
// }


// // ================== PAGE BUTTON REDIRECTS ==================
// const trouserBtn = document.querySelector(".Viewhi");
// if (trouserBtn) {
//   trouserBtn.addEventListener("click", () => {
//     window.location.href = "trouser.html";
//   });
// }

// const tshirtBtn = document.querySelector(".kholo");
// if (tshirtBtn) {
//   tshirtBtn.addEventListener("click", () => {
//     window.location.href = "Tshirts.html";
//   });
// }

// const newArrivalsBtn = document.querySelector(".tr-open");
// if (newArrivalsBtn) {
//   newArrivalsBtn.addEventListener("click", () => {
//     window.location.href = "newarri.html";
//   });
// }

// const contactBtn = document.querySelector(".uss");
// if (contactBtn) {
//   contactBtn.addEventListener("click", () => {
//     window.location.href = "contact us zaz.html";
//   });
// }


// // ================== CARD ZOOM EFFECT ==================
// const zoomDivs = document.querySelectorAll('.img1, .img2, .img3, .img4, .img5, .img6, .img7, .img8');

// zoomDivs.forEach(div => {
//   div.addEventListener('mousemove', (e) => {
//     const rect = div.getBoundingClientRect();
//     const x = ((e.clientX - rect.left) / rect.width) * 100;
//     const y = ((e.clientY - rect.top) / rect.height) * 100;
//     div.style.backgroundSize = '150%';
//     div.style.backgroundPosition = `${x}% ${y}%`;
//   });

//   div.addEventListener('mouseleave', () => {
//     div.style.backgroundSize = '100%';
//     div.style.backgroundPosition = 'center';
//   });
// });


// // ================== REVIEW CAROUSEL ==================
// const track = document.querySelector('.review-track');
// const cards = document.querySelectorAll('.review-card');

// if (track && cards.length > 0) {
//   const cardsPerSlide = 3;
//   const totalSlides = Math.ceil(cards.length / cardsPerSlide);
//   let current = 0;

//   setInterval(() => {
//     current = (current + 1) % totalSlides;
//     const translateX = -(100 / cardsPerSlide) * cardsPerSlide * current;
//     track.style.transform = `translateX(${translateX}%)`;
//   }, 3000);
// }


// // ================== SEARCH TOGGLE ==================
// const searchIcon = document.querySelector('.icoo');
// const searchBox = document.querySelector('.search-box');

// if (searchIcon && searchBox) {
//   searchIcon.addEventListener('click', () => {
//     const currentDisplay = searchBox.style.display;
//     searchBox.style.display = (currentDisplay === 'none' || currentDisplay === '') ? 'inline-block' : 'none';
//     if (searchBox.style.display === 'inline-block') searchBox.focus();
//   });

//   document.addEventListener('keydown', (e) => {
//     if (e.key === 'Escape') {
//       searchBox.style.display = 'none';
//     }
//   });

//   document.addEventListener('click', (e) => {
//     if (!e.target.closest('.search-box') && !e.target.closest('.icoo')) {
//       searchBox.style.display = 'none';
//     }
//   });
// }


// // ================== CART PANEL TOGGLE ==================
// const cartIcon = document.querySelector('.icoos');
// const cartPanel = document.getElementById('cartPanel');
// const closeCartBtn = document.getElementById('closeCartBtn');

// if (cartIcon && cartPanel) {
//   cartIcon.addEventListener('click', () => {
//     cartPanel.classList.toggle('show');
//   });
// }

// if (closeCartBtn && cartPanel) {
//   closeCartBtn.addEventListener('click', () => {
//     cartPanel.classList.remove('show');
//   });
// }


// // ================== PROFILE DROPDOWN ==================
// const profileIcon = document.querySelector('.chico');
// const profileDropdown = document.getElementById('profileDropdown');

// if (profileIcon && profileDropdown) {
//   profileIcon.addEventListener('click', () => {
//     profileDropdown.style.display = (profileDropdown.style.display === 'block') ? 'none' : 'block';
//   });

//   document.addEventListener('click', (e) => {
//     if (!profileIcon.contains(e.target) && !profileDropdown.contains(e.target)) {
//       profileDropdown.style.display = 'none';
//     }
//   });
// }


// // ================== DARK MODE TOGGLE ==================
// // const toggleBtn = document.getElementById('darkModeToggle');

// // if (toggleBtn) {
// //   const icon = toggleBtn.querySelector('i');

// //   // Load saved theme
// //   if (localStorage.getItem('theme') === 'dark') {
// //     document.body.classList.add('dark-mode');
// //     icon.classList.replace('fa-moon', 'fa-sun');
// //   }

// //   toggleBtn.addEventListener('click', () => {
// //     document.body.classList.toggle('dark-mode');
// //     const isDark = document.body.classList.contains('dark-mode');

// //     icon.classList.toggle('fa-moon', !isDark);
// //     icon.classList.toggle('fa-sun', isDark);

// //     localStorage.setItem('theme', isDark ? 'dark' : 'light');
// //   });
// // }
// const toggleBtn = document.getElementById('darkModeToggle');

// if (toggleBtn) {
//   const icon = toggleBtn.querySelector('i');

//   // Load saved theme
//   if (localStorage.getItem('theme') === 'dark') {
//     document.body.classList.add('dark-mode');
//   }

//   toggleBtn.addEventListener('click', () => {
//     document.body.classList.toggle('dark-mode');

//     // Save mode to localStorage
//     const isDark = document.body.classList.contains('dark-mode');
//     localStorage.setItem('theme', isDark ? 'dark' : 'light');
//   });
// }
// // <!-- ✅ JavaScript: Form submission using fetch -->

//   const form = document.getElementById('contactForm');
//   const messageDiv = document.getElementById('formMessage');

//   form.addEventListener('submit', function (e) {
//     e.preventDefault(); // stop default form submit

//     const formData = new FormData(form);

//     fetch('submission.php', {
//       method: 'POST',
//       body: formData
//     })
//     .then(response => response.text())
//     .then(result => {
//       messageDiv.textContent = '✅ Thank you! Your message was sent.';
//       messageDiv.style.color = 'green';
//       form.reset(); // Clear form inputs
//     })
//     .catch(error => {
//       messageDiv.textContent = '❌ Something went wrong.';
//       messageDiv.style.color = 'red';
//     });
//   });

// // Confirm script is loading
// console.log("JS loaded ✅");

// document.addEventListener("DOMContentLoaded", function () {
//   const input = document.querySelector('.inps');
//   const button = document.querySelector('.subbs');

//   if (!input || !button) {
//     console.error("Element not found");
//     return;
//   }

//   button.addEventListener('click', function (e) {
//     e.preventDefault();
//     const email = input.value.trim();

//     if (!email || !email.includes('@')) {
//       alert('Please enter a valid email address!');
//       return;
//     }

//     alert('Thank you for subscribing!');
//   });
// });
// ================== HERO SLIDER ==================
const heroSlides = document.querySelectorAll(".hero-slide");
let currentSlide = 0;

if (heroSlides.length > 0) {
  function showSlide(index) {
    heroSlides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    showSlide(currentSlide);
  }

  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");

  if (nextBtn) nextBtn.addEventListener("click", nextSlide);
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const prev = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
      showSlide(prev);
    });
  }

  setInterval(nextSlide, 5000);
}

// ================== PAGE BUTTON REDIRECTS ==================
const trouserBtn = document.querySelector(".Viewhi");
if (trouserBtn) {
  trouserBtn.addEventListener("click", () => {
    window.location.href = "trouser.html";
  });
}

const tshirtBtn = document.querySelector(".kholo");
if (tshirtBtn) {
  tshirtBtn.addEventListener("click", () => {
    window.location.href = "Tshirts.html";
  });
}

const newArrivalsBtn = document.querySelector(".tr-open");
if (newArrivalsBtn) {
  newArrivalsBtn.addEventListener("click", () => {
    window.location.href = "newarri.html";
  });
}

const contactBtn = document.querySelector(".uss");
if (contactBtn) {
  contactBtn.addEventListener("click", () => {
    window.location.href = "contact us zaz.html";
  });
}

// ================== CARD ZOOM EFFECT ==================
const zoomDivs = document.querySelectorAll('.img1, .img2, .img3, .img4, .img5, .img6, .img7, .img8, .img5-tr, .img6-tr, .img7-tr, .img8-tr, .img8-trs, .img5-ov, .img6-ov, .img7-ov, .img8-ov' );

zoomDivs.forEach(div => {
  div.addEventListener('mousemove', (e) => {
    const rect = div.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    div.style.backgroundSize = '150%';
    div.style.backgroundPosition = `${x}% ${y}%`;
  });

  div.addEventListener('mouseleave', () => {
    div.style.backgroundSize = '100%';
    div.style.backgroundPosition = 'center';
  });
});

// ================== REVIEW CAROUSEL ==================
const track = document.querySelector('.review-track');
const cards = document.querySelectorAll('.review-card');

if (track && cards.length > 0) {
  const cardsPerSlide = 3;
  const totalSlides = Math.ceil(cards.length / cardsPerSlide);
  let current = 0;

  setInterval(() => {
    current = (current + 1) % totalSlides;
    const translateX = -(100 / cardsPerSlide) * cardsPerSlide * current;
    track.style.transform = `translateX(${translateX}%)`;
  }, 3000);
}

// ================== SEARCH TOGGLE ==================
// const searchIcon = document.querySelector('.icoo');
// const searchBox = document.querySelector('.search-box');

// if (searchIcon && searchBox) {
//   searchIcon.addEventListener('click', () => {
//     const currentDisplay = searchBox.style.display;
//     searchBox.style.display = (currentDisplay === 'none' || currentDisplay === '') ? 'inline-block' : 'none';
//     if (searchBox.style.display === 'inline-block') searchBox.focus();
//   });

//   document.addEventListener('keydown', (e) => {
//     if (e.key === 'Escape') {
//       searchBox.style.display = 'none';
//     }
//   });

//   document.addEventListener('click', (e) => {
//     if (!e.target.closest('.search-box') && !e.target.closest('.icoo')) {
//       searchBox.style.display = 'none';
//     }
//   });
// }
document.addEventListener("DOMContentLoaded", function () {
  const searchIcon = document.querySelector(".icoo"); // 👈 class based
  const searchBar = document.getElementById("searchBar");
  const closeBtn = document.getElementById("closeSearchBtn");

  searchIcon.addEventListener("click", () => {
    searchBar.style.display = "flex";
    searchBar.querySelector("input").focus();
  });

  closeBtn.addEventListener("click", () => {
    searchBar.style.display = "none";
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      searchBar.style.display = "none";
    }
  });
});



// ================== CART PANEL TOGGLE ==================
const cartIcon = document.querySelector('.icoos');
const cartPanel = document.getElementById('cartPanel');
const closeCartBtn = document.getElementById('closeCartBtn');

if (cartIcon && cartPanel) {
  cartIcon.addEventListener('click', () => {
    cartPanel.classList.toggle('show');
  });
}

if (closeCartBtn && cartPanel) {
  closeCartBtn.addEventListener('click', () => {
    cartPanel.classList.remove('show');
  });
}

// ================== PROFILE DROPDOWN ==================
const profileIcon = document.querySelector('.chico');
const profileDropdown = document.getElementById('profileDropdown');

if (profileIcon && profileDropdown) {
  profileIcon.addEventListener('click', () => {
    profileDropdown.style.display = (profileDropdown.style.display === 'block') ? 'none' : 'block';
  });

  document.addEventListener('click', (e) => {
    if (!profileIcon.contains(e.target) && !profileDropdown.contains(e.target)) {
      profileDropdown.style.display = 'none';
    }
  });
}

// ================== DARK MODE TOGGLE ==================
const toggleBtn = document.getElementById('darkModeToggle');

if (toggleBtn) {
  const icon = toggleBtn.querySelector('i');

  // Load saved theme
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
  }

  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

// ================== CONTACT FORM (AJAX) ==================
// document.addEventListener("DOMContentLoaded", function () {
//   const form = document.getElementById('contactForm');
//   const messageDiv = document.getElementById('formMessage');

//   if (form && messageDiv) {
//     form.addEventListener('submit', function (e) {
//       e.preventDefault();
//       const formData = new FormData(form);

//       fetch('confirm.php', {
//         method: 'POST',
//         body: formData
//       })
//         .then(response => response.text())
//         .then(result => {
//           messageDiv.textContent = '✅ Thank you! Your message was sent.';
//           messageDiv.style.color = 'green';
//           form.reset();
//         })
//         .catch(error => {
//           messageDiv.textContent = '❌ Something went wrong.';
//           messageDiv.style.color = 'red';
//         });
//     });
//   }
// });


// document.addEventListener("DOMContentLoaded", function () {
//   const form = document.getElementById("contactForm");
//   const toast = document.getElementById("toast");
//   const toastMessage = document.getElementById("toastMessage");
//   const formMessage = document.getElementById("formMessage");

//   if (form) {
//     form.addEventListener("submit", function (e) {
//       e.preventDefault(); // Prevent actual form submission (for AJAX)

//       // Simulate form sending
//       const formData = new FormData(form);

//       fetch("confirm.php", {
//         method: "POST",
//         body: formData,
//       })
//         .then((res) => res.text())
//         .then((data) => {
//           showToast("✅ Message sent successfully!");
//           showFormPopup("✅ Your message has been received.");
//           form.reset();
//         })
//         .catch((err) => {
//           showToast("❌ Failed to send message.");
//           showFormPopup("❌ Something went wrong.");
//         });
//     });
//   }

//   function showToast(message) {
//     toastMessage.innerText = message;
//     toast.classList.add("show");
//     setTimeout(() => {
//       toast.classList.remove("show");
//     }, 4000);
//   }

//   function showFormPopup(message) {
//     formMessage.innerText = message;
//     formMessage.classList.add("show");
//     setTimeout(() => {
//       formMessage.classList.remove("show");
//     }, 4000);
//   }
// });
// document.addEventListener("DOMContentLoaded", function () {
//   const form = document.getElementById("contactForm");
//   const toast = document.getElementById("toast");
//   const toastMessage = document.getElementById("toastMessage");

//   if (form) {
//     form.addEventListener("submit", function (e) {
//       e.preventDefault();

//       const formData = new FormData(form);

//       fetch("confirm.php", {
//         method: "POST",
//         body: formData,
//       })
//         .then((res) => res.text())
//         .then((data) => {
//           showToast("✅ Message sent successfully!");
//           form.reset();
//         })
//         .catch((err) => {
//           showToast("❌ Failed to send message.");
//         });
//     });
//   }

//   function showToast(message) {
//     if (!toast || !toastMessage) return; // ✅ Safety check
//     toastMessage.innerText = message;
//     toast.classList.add("show");
//     setTimeout(() => {
//       toast.classList.remove("show");
//     }, 4000);
//   }
// });
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  if (form && formMessage) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const formData = new FormData(form);

      fetch("confirm.php", {
        method: "POST",
        body: formData
      })
        .then(res => res.text())
        .then(data => {
          formMessage.textContent = "✅ Message sent successfully!";
          formMessage.className = "form-popup"; // remove error class if present
          formMessage.style.display = "block";
          form.reset();
        })
        .catch(err => {
          formMessage.textContent = "❌ Failed to send message.";
          formMessage.className = "form-popup error";
          formMessage.style.display = "block";
        });

      // Auto-hide after 4 seconds
      setTimeout(() => {
        formMessage.style.display = "none";
      }, 4000);
    });
  }
});


  // ================== NEWSLETTER FORM ==================
//   console.log("butoon");
// const input = document.querySelector('.inps');
// const button = document.querySelector('.subbsi');

// if (!input || !button) {
//   console.warn("Newsletter input or button not found");
//   // ❌ return hata diya
// } else {
//   button.addEventListener('click', function (e) {
//     e.preventDefault();
//     const email = input.value.trim();

//     if (!email || !email.includes('@')) {
//       alert('Please enter a valid email address!');
//       return; // ✅ yeh sahi hai kyunki function ke andar hai
//     }

//     alert('Thank you for subscribing!');
//   });
// }
// Button & input reference
// document.addEventListener("DOMContentLoaded", function () {
//   const input = document.querySelector('.inps');
//   const button = document.querySelector('.subbsi');

//   if (!input || !button) {
//     console.warn("Newsletter input or button not found");
//   } else {
//     button.addEventListener('click', function (e) {
//       e.preventDefault();
//       const email = input.value.trim();
//       if (!email || !email.includes('@')) {
//         showPopup('Please enter a valid email address!');
//         return;
//       }
//       showPopup('Thank you for subscribing!');
//       input.value = ''; // ✅ clear input
//     });
//   }

  
// });
// ✅ Make functions global so HTML onclick can access them
window.showPopup = function (message) {
  const popup = document.getElementById('popup');
  const msg = document.getElementById('popup-message');

  if (popup && msg) {
    msg.textContent = message;
    popup.style.display = 'block';
  }
};

window.closePopup = function () {
  const popup = document.getElementById('popup');
  if (popup) {
    popup.style.display = 'none';
  }
};

document.addEventListener("DOMContentLoaded", function () {
  const input = document.querySelector('.inps');
  const button = document.querySelector('.subbsi');

  if (!input || !button) {
    console.warn("Newsletter input or button not found");
    return;
  }

  button.addEventListener('click', function (e) {
    e.preventDefault();
    const email = input.value.trim();

    if (!email || !email.includes('@')) {
      showPopup('Please enter a valid email address!');
      return;
    }

    showPopup('Thank you for subscribing!');
    input.value = '';
  });
});


// ================== LOAD CART FUNCTION ==================
function loadCart() {
  fetch('cart-items.php')
    .then(res => res.json())
    .then(items => {
      const container = document.getElementById('cartItemsContainer');
      const totalDiv = document.getElementById('cartTotal');
      container.innerHTML = '';
      let total = 0;

      if (items.length === 0) {
        container.innerHTML = '<p>🛒 Cart is empty</p>';
        totalDiv.innerHTML = '<strong>Total:</strong> Rs. 0';
        return;
      }

      items.forEach(item => {
        total += parseInt(item.price);
        // Add data-id attribute for item id to identify for removal
        container.innerHTML += `
          <div class="cart-item" data-id="${item.id}">
            <div class="item-details">
              <h4>${item.product}</h4>
              <p>Price: Rs. ${item.price}</p>
              <button class="remove-btn">Remove</button>
            </div>
          </div>
        `;
      });

      totalDiv.innerHTML = `<strong>Total:</strong> Rs. ${total}`;

      // Add event listeners to Remove buttons dynamically
      const removeButtons = container.querySelectorAll('.remove-btn');
      removeButtons.forEach(button => {
        button.addEventListener('click', () => {
          const cartItem = button.closest('.cart-item');
          const itemId = cartItem.getAttribute('data-id');

          fetch('remove-from-cart.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: itemId })
          })
          .then(res => res.json())
          .then(data => {
            if (data.success) {
              loadCart(); // Refresh cart after removal
            } else {
              alert('Error removing item');
            }
          })
          .catch(() => alert('Server error'));
        });
      });
    })
    .catch(err => {
      console.error("Error loading cart:", err);
    });
}

// ================== SHOW POPUP NEAR BUTTON ==================
function showPopupNearButton(button, message) {
  let popup = document.getElementById('buttonPopup');
  if (!popup) {
    popup = document.createElement('div');
    popup.id = 'buttonPopup';
    popup.style.position = 'absolute';
    popup.style.backgroundColor = 'rgba(0, 128, 0, 0.8)';
    popup.style.color = 'white';
    popup.style.padding = '5px 10px';
    popup.style.borderRadius = '5px';
    popup.style.fontSize = '14px';
    popup.style.zIndex = '9999';
    popup.style.transition = 'opacity 0.3s ease';
    popup.style.opacity = '0';
    document.body.appendChild(popup);
  }

  popup.textContent = message;

  const rect = button.getBoundingClientRect();
  popup.style.top = `${window.scrollY + rect.top - popup.offsetHeight - 8}px`;
  popup.style.left = `${window.scrollX + rect.left}px`;
  popup.style.opacity = '1';

  clearTimeout(popup.hideTimeout);
  popup.hideTimeout = setTimeout(() => {
    popup.style.opacity = '0';
  }, 2000);
}

// ================== DOM CONTENT LOADED ==================
document.addEventListener('DOMContentLoaded', () => {
  const cartIcon = document.querySelector('.icoos');
  const cartPanel = document.getElementById('cartPanel');
  const closeCartBtn = document.getElementById('closeCartBtn');

  if (cartIcon && cartPanel && closeCartBtn) {
    cartIcon.addEventListener('click', () => {
      cartPanel.style.display = 'block';
      loadCart();
    });

    closeCartBtn.addEventListener('click', () => {
      cartPanel.style.display = 'none';
    });
  }

  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const subMain = btn.closest('.sub-main');
      if (!subMain) return;

      const product = subMain.querySelector('.text')?.innerText || '';
      const priceText = subMain.querySelector('.price')?.innerText || '';
      const priceMatch = priceText.match(/Now RS\s*([\d,]+)/i);
      const price = priceMatch ? priceMatch[1].replace(/,/g, '') : '0';

      fetch('add-to-cart.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product, price })
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            showPopupNearButton(btn, 'Added to Cart!');
            loadCart();
          } else {
            alert('Error adding to cart');
          }
        })
        .catch(err => {
          console.error('Fetch Error:', err);
          alert('Server error');
        });
    });
  });
});















