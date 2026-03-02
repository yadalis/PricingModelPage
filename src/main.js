// Pricing Page Interactive Features

// Get all pricing cards and the floating outlines
const pricingCards = document.querySelectorAll('[data-plan]');
const cardsContainer = document.getElementById('pricing-grid');
const hoverOutline = document.getElementById('hover-outline');
const floatingOutline = document.getElementById('floating-outline');
const selectedBadge = document.getElementById('selected-badge');
const clickCountBadge = document.getElementById('click-count-badge');

// Track the currently clicked (persisted) active card
let activeSelectedCard = null;

// Track click counts for each card
const clickCounts = {
  'INDIE': 0,
  'STANDARD': 0,
  'MAX': 0,
  'ENTERPRISE': 0
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  // Set second card (STANDARD) as default active selection
  activeSelectedCard = pricingCards[1];

  // Set initial click count for STANDARD card
  clickCounts['STANDARD'] = 1;
  updateClickCountBadge('STANDARD');

  // Position outline and badge on the active card after a brief delay to ensure layout is ready
  setTimeout(() => {
    if (activeSelectedCard) {
      positionOutline(activeSelectedCard);
      positionBadge(activeSelectedCard);
      activeSelectedCard.style.backgroundColor = '#f3f4f6';
      setButtonGreen(activeSelectedCard);
    }
  }, 50);

  setupEventListeners();
});

// Setup all event listeners
function setupEventListeners() {
  // Card hover and click events
  pricingCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      positionHoverOutline(card);
    });

    card.addEventListener('click', () => {
      // Remove background and reset button from previously selected card
      if (activeSelectedCard) {
        activeSelectedCard.style.backgroundColor = '';
        resetButtonStyle(activeSelectedCard);
      }

      // Update the persisted active selection
      activeSelectedCard = card;

      // Increment click count for this card
      const planName = card.getAttribute('data-plan');
      clickCounts[planName]++;
      updateClickCountBadge(planName);

      positionOutline(card);
      positionBadge(card);

      // Set background color for selected card
      card.style.backgroundColor = '#f3f4f6';

      // Set button to green for selected card
      setButtonGreen(card);

      // Log to console
      if (planName === 'ENTERPRISE') {
        console.log('Enterprise contact requested');
      } else {
        console.log(`Selected plan: ${planName}`);
      }
    });

    // Keyboard focus support
    card.setAttribute('tabindex', '0');
    card.addEventListener('focus', () => {
      positionHoverOutline(card);
    });

    card.addEventListener('blur', () => {
      hideHoverOutline();
    });

    // Keyboard interaction (Enter/Space to select)
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();

        // Remove background and reset button from previously selected card
        if (activeSelectedCard) {
          activeSelectedCard.style.backgroundColor = '';
          resetButtonStyle(activeSelectedCard);
        }

        activeSelectedCard = card;

        // Increment click count for this card
        const planName = card.getAttribute('data-plan');
        clickCounts[planName]++;
        updateClickCountBadge(planName);

        positionOutline(card);
        positionBadge(card);

        // Set background color for selected card
        card.style.backgroundColor = '#f3f4f6';

        // Set button to green for selected card
        setButtonGreen(card);

        if (planName === 'ENTERPRISE') {
          console.log('Enterprise contact requested');
        } else {
          console.log(`Selected plan: ${planName}`);
        }
      }
    });
  });

  // Container mouseleave - hide hover outline
  if (cardsContainer) {
    cardsContainer.addEventListener('mouseleave', () => {
      hideHoverOutline();
    });
  }

  // Button click events
  const buttons = document.querySelectorAll('button');
  buttons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.stopPropagation(); // Prevent card click from firing
      const card = e.target.closest('[data-plan]');

      if (card) {
        // Remove background and reset button from previously selected card
        if (activeSelectedCard) {
          activeSelectedCard.style.backgroundColor = '';
          resetButtonStyle(activeSelectedCard);
        }

        // Update the persisted active selection
        activeSelectedCard = card;

        // Increment click count for this card
        const planName = card.getAttribute('data-plan');
        clickCounts[planName]++;
        updateClickCountBadge(planName);

        positionOutline(card);
        positionBadge(card);

        // Set background color for selected card
        card.style.backgroundColor = '#f3f4f6';

        // Set button to green for selected card
        setButtonGreen(card);

        if (planName === 'ENTERPRISE') {
          console.log('Enterprise contact requested');
        } else {
          console.log(`Selected plan: ${planName}`);
        }
      }
    });
  });

  // Handle window resize - reposition outline and badge
  window.addEventListener('resize', () => {
    if (activeSelectedCard) {
      positionOutline(activeSelectedCard);
      positionBadge(activeSelectedCard);
    }
  });
}

// Position the hover outline (blue) over a specific card
function positionHoverOutline(card) {
  if (!card || !hoverOutline || !cardsContainer) return;

  // Get the bounding rectangles
  const cardRect = card.getBoundingClientRect();
  const containerRect = cardsContainer.getBoundingClientRect();

  // Calculate position relative to the container
  const top = cardRect.top - containerRect.top;
  const left = cardRect.left - containerRect.left;
  const width = cardRect.width;
  const height = cardRect.height;

  // Apply the position and size to the hover outline
  hoverOutline.style.top = `${top}px`;
  hoverOutline.style.left = `${left}px`;
  hoverOutline.style.width = `${width}px`;
  hoverOutline.style.height = `${height}px`;
  hoverOutline.style.opacity = '1';
}

// Position the selection outline (green) over a specific card
function positionOutline(card) {
  if (!card || !floatingOutline || !cardsContainer) return;

  // Get the bounding rectangles
  const cardRect = card.getBoundingClientRect();
  const containerRect = cardsContainer.getBoundingClientRect();

  // Calculate position relative to the container
  const top = cardRect.top - containerRect.top;
  const left = cardRect.left - containerRect.left;
  const width = cardRect.width;
  const height = cardRect.height;

  // Apply the position and size to the floating outline
  floatingOutline.style.top = `${top}px`;
  floatingOutline.style.left = `${left}px`;
  floatingOutline.style.width = `${width}px`;
  floatingOutline.style.height = `${height}px`;
  floatingOutline.style.opacity = '1';
}

// Position the selected badge on the active card only
function positionBadge(card) {
  if (!card || !selectedBadge || !cardsContainer) return;

  // Get the bounding rectangles
  const cardRect = card.getBoundingClientRect();
  const containerRect = cardsContainer.getBoundingClientRect();

  // Calculate position relative to the container
  const top = cardRect.top - containerRect.top;
  const left = cardRect.left - containerRect.left;
  const width = cardRect.width;

  // Position badge at the top center of the card, 12px above (matching -top-3 which is 12px)
  selectedBadge.style.top = `${top - 12}px`;
  selectedBadge.style.left = `${left + width / 2}px`;
  selectedBadge.style.transform = 'translateX(-50%)';
  selectedBadge.style.opacity = '1';
}

// Hide the hover outline
function hideHoverOutline() {
  if (hoverOutline) {
    hoverOutline.style.opacity = '0';
  }
}

// Hide the selection outline
function hideOutline() {
  if (floatingOutline) {
    floatingOutline.style.opacity = '0';
  }
}

// Set button to green for selected card
function setButtonGreen(card) {
  const button = card.querySelector('button');
  if (button) {
    const planName = card.getAttribute('data-plan');
    // Don't change the Contact sales button style
    if (planName !== 'ENTERPRISE') {
      button.classList.remove('bg-black', 'hover:bg-gray-800');
      button.classList.add('bg-green-600', 'hover:bg-green-700');
    }
  }

  // Set counter badge to green for selected card
  const badge = card.querySelector('[data-count-badge]');
  if (badge) {
    badge.classList.remove('bg-black', 'hover:bg-gray-800');
    badge.classList.add('bg-green-600', 'hover:bg-green-700');
  }

  // Set checkmarks to green for selected card
  const checkmarks = card.querySelectorAll('.checkmark-icon');
  checkmarks.forEach(checkmark => {
    checkmark.classList.remove('text-black');
    checkmark.classList.add('text-green-600');
  });
}

// Reset button to black for unselected card
function resetButtonStyle(card) {
  const button = card.querySelector('button');
  if (button) {
    const planName = card.getAttribute('data-plan');
    // Don't change the Contact sales button style
    if (planName !== 'ENTERPRISE') {
      button.classList.remove('bg-green-600', 'hover:bg-green-700');
      button.classList.add('bg-black', 'hover:bg-gray-800');
    }
  }

  // Reset counter badge to black for unselected card
  const badge = card.querySelector('[data-count-badge]');
  if (badge) {
    badge.classList.remove('bg-green-600', 'hover:bg-green-700');
    badge.classList.add('bg-black', 'hover:bg-gray-800');
  }

  // Reset checkmarks to black for unselected card
  const checkmarks = card.querySelectorAll('.checkmark-icon');
  checkmarks.forEach(checkmark => {
    checkmark.classList.remove('text-green-600');
    checkmark.classList.add('text-black');
  });
}

// Update the click count badge for a specific card
function updateClickCountBadge(planName) {
  const badge = document.querySelector(`[data-count-badge="${planName}"]`);
  if (badge) {
    badge.textContent = clickCounts[planName];
  }
}

