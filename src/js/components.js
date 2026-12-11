import { products } from './products.js';

// Setup the late-night combo builder
export function setupComboBuilder(onAddComboToCart) {
  const container = document.getElementById('combo-builder-root');
  if (!container) return;

  // Selected state for the combo builder
  let comboState = {
    beverages: null,
    snacks: null,
    smokesOrSweets: null // can be smokes or sweets
  };

  function renderBuilder() {
    const bevList = products.filter(p => p.category === 'beverages');
    const snackList = products.filter(p => p.category === 'snacks');
    const smokeSweetList = products.filter(p => p.category === 'smokes' || p.category === 'sweets');

    container.innerHTML = `
      <div class="combo-builder-card p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-xl">
        <h3 class="text-2xl font-bold tracking-tight text-white mb-2 flex items-center gap-2">
          <span>🍳</span> Late-Night Combo Builder
          <span class="text-xs bg-rose-500/20 text-rose-400 px-2 py-0.5 rounded-full border border-rose-500/30">15% OFF</span>
        </h3>
        <p class="text-sm text-gray-400 mb-6">Mix a drink, a snack, and a smoke/sweet to lock in the ultimate midnight savings!</p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <!-- Slot 1: Beverage -->
          <div class="combo-slot border border-dashed border-white/10 rounded-xl p-4 flex flex-col items-center bg-black/20 relative min-h-[220px]">
            <span class="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">1. Pick a Drink</span>
            ${comboState.beverages ? renderSelectedSlot(comboState.beverages, 'beverages') : renderSlotPlaceholder('🥤', 'Select a refreshing drink')}
            <div class="w-full mt-auto pt-4 border-t border-white/5 max-h-[140px] overflow-y-auto custom-scrollbar">
              ${bevList.map(p => renderItemOption(p, comboState.beverages?.id === p.id)).join('')}
            </div>
          </div>

          <!-- Slot 2: Snack -->
          <div class="combo-slot border border-dashed border-white/10 rounded-xl p-4 flex flex-col items-center bg-black/20 relative min-h-[220px]">
            <span class="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">2. Pick a Snack</span>
            ${comboState.snacks ? renderSelectedSlot(comboState.snacks, 'snacks') : renderSlotPlaceholder('🍿', 'Select crunchy munchies')}
            <div class="w-full mt-auto pt-4 border-t border-white/5 max-h-[140px] overflow-y-auto custom-scrollbar">
              ${snackList.map(p => renderItemOption(p, comboState.snacks?.id === p.id)).join('')}
            </div>
          </div>

          <!-- Slot 3: Smoke/Sweet -->
          <div class="combo-slot border border-dashed border-white/10 rounded-xl p-4 flex flex-col items-center bg-black/20 relative min-h-[220px]">
            <span class="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">3. Pick a Smoke/Sweet</span>
            ${comboState.smokesOrSweets ? renderSelectedSlot(comboState.smokesOrSweets, 'smokesOrSweets') : renderSlotPlaceholder('🚬', 'Select biri or sweet treat')}
            <div class="w-full mt-auto pt-4 border-t border-white/5 max-h-[140px] overflow-y-auto custom-scrollbar">
              ${smokeSweetList.map(p => renderItemOption(p, comboState.smokesOrSweets?.id === p.id)).join('')}
            </div>
          </div>
        </div>

        <div id="combo-summary-root" class="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <!-- Will be rendered by updateSummary() -->
        </div>
      </div>
    `;

    // Attach event listeners
    container.querySelectorAll('.combo-option').forEach(el => {
      el.addEventListener('click', (e) => {
        const itemId = el.getAttribute('data-id');
        const slotType = el.getAttribute('data-slot');
        const item = products.find(p => p.id === itemId);
        
        comboState[slotType] = comboState[slotType]?.id === item.id ? null : item;
        renderBuilder();
        updateSummary();
      });
    });

    // Attach clear listeners
    container.querySelectorAll('.clear-slot').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const slotType = el.getAttribute('data-slot');
        comboState[slotType] = null;
        renderBuilder();
        updateSummary();
      });
    });

    updateSummary();
  }

  function renderSlotPlaceholder(emoji, text) {
    return `
      <div class="flex flex-col items-center justify-center my-4 text-center">
        <span class="text-4xl filter drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] mb-2 animate-pulse">${emoji}</span>
        <p class="text-xs text-gray-500">${text}</p>
      </div>
    `;
  }

  function renderSelectedSlot(item, slot) {
    return `
      <div class="flex flex-col items-center justify-center my-2 text-center w-full bg-white/[0.04] p-3 rounded-lg border border-white/10 relative group">
        <button class="clear-slot absolute top-1 right-1 text-gray-500 hover:text-rose-400 p-1 transition" data-slot="${slot}">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
        <div class="w-10 h-10 text-primary mb-1 flex items-center justify-center">
          ${item.icon}
        </div>
        <p class="text-xs font-semibold text-white truncate max-w-[140px]">${item.name}</p>
        <p class="text-xs text-primary font-bold mt-1">₹${item.price}</p>
      </div>
    `;
  }

  function renderItemOption(item, isSelected) {
    return `
      <div class="combo-option flex items-center justify-between p-2 rounded-lg cursor-pointer transition mb-1 text-xs ${
        isSelected 
          ? 'bg-rose-500/20 text-white border border-rose-500/30' 
          : 'bg-white/[0.02] text-gray-400 hover:bg-white/[0.05] border border-transparent'
      }" data-id="${item.id}" data-slot="${item.category === 'beverages' ? 'beverages' : item.category === 'snacks' ? 'snacks' : 'smokesOrSweets'}">
        <span class="truncate pr-2">${item.name}</span>
        <span class="font-semibold shrink-0 text-white">₹${item.price}</span>
      </div>
    `;
  }

  function updateSummary() {
    const summaryContainer = document.getElementById('combo-summary-root');
    if (!summaryContainer) return;

    const { beverages, snacks, smokesOrSweets } = comboState;
    const isComplete = beverages && snacks && smokesOrSweets;

    if (!isComplete) {
      summaryContainer.innerHTML = `
        <div class="text-sm text-gray-500">Select one item in each category to unlock the bundle discount.</div>
        <button class="px-6 py-2.5 rounded-lg font-bold text-sm bg-white/10 text-white/40 cursor-not-allowed border border-white/5" disabled>
          Assemble Combo
        </button>
      `;
      return;
    }

    const originalTotal = beverages.price + snacks.price + smokesOrSweets.price;
    const discount = Math.round(originalTotal * 0.15);
    const comboPrice = originalTotal - discount;

    summaryContainer.innerHTML = `
      <div class="flex flex-col">
        <span class="text-xs text-gray-400">Total Bundle Price</span>
        <div class="flex items-baseline gap-2">
          <span class="text-3xl font-black text-rose-500">₹${comboPrice}</span>
          <span class="text-sm text-gray-500 line-through">₹${originalTotal}</span>
          <span class="text-xs text-emerald-400 font-semibold">(Save ₹${discount})</span>
        </div>
      </div>
      <button id="add-combo-btn" class="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-bold text-sm rounded-xl hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] transition duration-300 transform active:scale-95">
        Add Midnight Combo to Cart 🚀
      </button>
    `;

    document.getElementById('add-combo-btn')?.addEventListener('click', () => {
      const comboItem = {
        id: `combo-${Date.now()}`,
        name: 'Midnight Munchies Combo',
        price: comboPrice,
        isCombo: true,
        items: [beverages, snacks, smokesOrSweets],
        quantity: 1,
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>`
      };

      onAddComboToCart(comboItem);
      
      // Reset State
      comboState = { beverages: null, snacks: null, smokesOrSweets: null };
      renderBuilder();
    });
  }

  renderBuilder();
}

// Float custom popup notice
export function triggerToast(message) {
  const container = document.getElementById('toast-container') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = 'toast-bubble flex items-center gap-3 px-4 py-3 rounded-xl border border-white/10 bg-black/80 backdrop-blur-xl text-white shadow-2xl transition duration-300 transform translate-y-4 opacity-0 text-sm font-semibold max-w-sm';
  
  toast.innerHTML = `
    <span class="text-rose-500">✨</span>
    <span class="flex-1">${message}</span>
  `;

  container.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
  }, 10);

  // Auto remove
  setTimeout(() => {
    toast.classList.add('translate-y--4', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function createToastContainer() {
  const div = document.createElement('div');
  div.id = 'toast-container';
  div.className = 'fixed bottom-6 right-6 flex flex-col gap-2 z-50 pointer-events-none';
  document.body.appendChild(div);
  return div;
}

// Live Rider Simulator
export function startDeliverySimulation(container, onClose) {
  if (!container) return;

  const steps = [
    { label: 'Kitchen Preparing', desc: 'Dhaba is compiling your chips and hot beverages.', icon: '🍳', duration: 3000 },
    { label: 'Bagging Order', desc: 'Rider is packing your ice-cold Coke and warm Biri.', icon: '📦', duration: 4000 },
    { label: 'Rider on Route', desc: 'Rider is speeding through the neon-lit city streets.', icon: '🛵', duration: 6000 },
    { label: 'Nearly There', desc: 'Rider just turned the corner onto your street! Almost there!', icon: '🏍️', duration: 4000 },
    { label: 'Delivered', desc: 'Rider is outside! Grab your munchies and enjoy the night!', icon: '🎉', duration: 0 }
  ];

  let currentStep = 0;

  function renderSimulationState() {
    const step = steps[currentStep];
    const progressPercent = (currentStep / (steps.length - 1)) * 100;

    container.innerHTML = `
      <div class="flex flex-col items-center justify-center p-6 text-center text-white bg-black/90 rounded-2xl max-w-lg w-full mx-auto border border-white/10 relative overflow-hidden">
        <!-- Floating neon lights decoration -->
        <div class="absolute -top-24 -left-24 w-48 h-48 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-24 -right-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <h3 class="text-xl font-bold tracking-tight text-white mb-2 flex items-center gap-2">
          <span>⚡</span> Live Delivery Tracker
        </h3>
        <p class="text-xs text-gray-500 mb-6">Order ID: #BAC-${Math.floor(100000 + Math.random() * 900000)}</p>

        <!-- Dynamic Icon Area -->
        <div class="relative w-28 h-28 rounded-full bg-white/[0.03] border border-white/5 flex items-center justify-center mb-6 filter drop-shadow-[0_0_15px_rgba(244,63,94,0.1)]">
          <span class="text-5xl animate-bounce">${step.icon}</span>
          ${currentStep < steps.length - 1 ? `<div class="absolute inset-0 rounded-full border-2 border-dashed border-rose-500/30 animate-spin" style="animation-duration: 20s"></div>` : ''}
        </div>

        <!-- Status Details -->
        <h4 class="text-lg font-bold text-white mb-1">${step.label}</h4>
        <p class="text-sm text-gray-400 max-w-sm mb-6 min-h-[40px]">${step.desc}</p>

        <!-- Simulated Progress Bar -->
        <div class="w-full bg-white/5 h-2.5 rounded-full overflow-hidden mb-6 relative">
          <div class="h-full bg-gradient-to-r from-rose-500 to-cyan-500 transition-all duration-1000 ease-out" style="width: ${progressPercent}%"></div>
        </div>

        <!-- Timeline Steps -->
        <div class="grid grid-cols-5 w-full text-[10px] text-gray-500 font-semibold mb-8">
          ${steps.map((s, idx) => `
            <div class="flex flex-col items-center gap-1 ${idx <= currentStep ? 'text-rose-400' : ''}">
              <div class="w-4 h-4 rounded-full border flex items-center justify-center ${
                idx < currentStep 
                  ? 'bg-rose-500 border-rose-500 text-white' 
                  : idx === currentStep 
                    ? 'border-rose-500 text-rose-500 bg-black' 
                    : 'border-white/10 text-gray-600'
              }">
                ${idx < currentStep ? '✓' : idx + 1}
              </div>
              <span class="hidden sm:inline">${s.label.split(' ')[0]}</span>
            </div>
          `).join('')}
        </div>

        <!-- Mock Map Simulation -->
        <div class="w-full h-36 bg-black/40 border border-white/5 rounded-xl mb-6 relative overflow-hidden flex flex-col justify-end p-2 text-[10px] text-gray-500">
          <!-- Background Grid lines representing roads -->
          <div class="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-4 opacity-10 pointer-events-none">
            ${Array(24).fill(0).map(() => `<div class="border border-white"></div>`).join('')}
          </div>
          
          <!-- Route Line -->
          <svg class="absolute inset-0 w-full h-full stroke-white/10 stroke-2" fill="none">
            <path id="delivery-route-line" d="M 40 100 Q 140 20 T 300 60 L 420 50" stroke-dasharray="4,4" />
          </svg>

          <svg class="absolute inset-0 w-full h-full stroke-rose-500/50 stroke-2" fill="none">
            <path id="delivery-route-progress" d="M 40 100 Q 140 20 T 300 60 L 420 50" stroke-dasharray="450" stroke-dashoffset="${450 - (450 * (progressPercent / 100))}" class="transition-all duration-1000" />
          </svg>

          <!-- Store Point -->
          <div class="absolute left-[30px] bottom-[30px] flex flex-col items-center">
            <span class="text-xs">🏪</span>
            <span class="bg-black/60 px-1 rounded text-[8px] border border-white/5 text-white">Dhaba</span>
          </div>

          <!-- Customer Point -->
          <div class="absolute right-[50px] top-[40px] flex flex-col items-center">
            <span class="text-xs">🏠</span>
            <span class="bg-black/60 px-1 rounded text-[8px] border border-white/5 text-white">You</span>
          </div>

          <!-- Rider Avatar -->
          ${currentStep < steps.length - 1 ? `
            <div id="sim-rider" class="absolute text-lg transition-all duration-1000 ease-out" style="transform: translate(-50%, -50%);">
              🛵
            </div>
          ` : ''}
          
          <div class="bg-black/80 px-2 py-1 rounded text-[9px] border border-white/5 text-gray-400 z-10 w-fit backdrop-blur-sm">
            Live GPS Tracking Simulation (High Accuracy)
          </div>
        </div>

        <!-- Action Button -->
        <button id="close-sim-btn" class="w-full px-6 py-2.5 rounded-xl text-sm font-bold bg-white/5 hover:bg-white/10 text-white transition ${
          currentStep === steps.length - 1 ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] !text-white' : ''
        }" ${currentStep < steps.length - 1 ? 'disabled' : ''}>
          ${currentStep === steps.length - 1 ? 'Grab Munchies & Close 🔥' : 'Simulating Ride... Please Wait'}
        </button>
      </div>
    `;

    // Position the rider icon along a simulated curve
    const rider = document.getElementById('sim-rider');
    if (rider) {
      // Map step to path coordinates
      const coords = [
        { x: '45px', y: '95px' },    // Dhaba
        { x: '100px', y: '60px' },   // Packed
        { x: '200px', y: '35px' },   // Highway
        { x: '320px', y: '55px' },   // Suburbs
        { x: '400px', y: '45px' }    // Customer
      ];
      const pos = coords[currentStep];
      rider.style.left = pos.x;
      rider.style.top = pos.y;
    }

    // Bind Close click
    document.getElementById('close-sim-btn')?.addEventListener('click', () => {
      if (currentStep === steps.length - 1) {
        onClose();
      }
    });
  }

  function advanceStep() {
    if (currentStep < steps.length - 1) {
      setTimeout(() => {
        currentStep++;
        renderSimulationState();
        advanceStep();
      }, steps[currentStep].duration);
    }
  }

  renderSimulationState();
  advanceStep();
}
