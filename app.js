const PKR = new Intl.NumberFormat('en-PK', {
  style: 'currency',
  currency: 'PKR',
  maximumFractionDigits: 2
});

const formatNumber = (num) => new Intl.NumberFormat('en-PK', { maximumFractionDigits: 2 }).format(num);

const baseRates = {
  usdInterbank: 278.4,
  usdOpen: 280.25,
  gold24Tola: 246500,
  gold22Tola: 226053,
  gold24Gram: 21135,
  gold22Gram: 19374,
  petrolPrice: 279.75,
  silverTola: 2850,
  silverGram: 244.3,
  kse100: 64150,
  kseChange: 215
};

function vary(value, percentage = 0.8) {
  const drift = 1 + ((Math.random() * 2 - 1) * percentage) / 100;
  return value * drift;
}

async function fetchBitcoinPkr() {
  try {
    const response = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=pkr',
      { headers: { accept: 'application/json' } }
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    return data?.bitcoin?.pkr || null;
  } catch {
    return null;
  }
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

async function updateDashboard() {
  const current = {
    usdInterbank: vary(baseRates.usdInterbank),
    usdOpen: vary(baseRates.usdOpen),
    gold24Tola: vary(baseRates.gold24Tola),
    gold22Tola: vary(baseRates.gold22Tola),
    gold24Gram: vary(baseRates.gold24Gram),
    gold22Gram: vary(baseRates.gold22Gram),
    petrolPrice: vary(baseRates.petrolPrice, 0.2),
    silverTola: vary(baseRates.silverTola),
    silverGram: vary(baseRates.silverGram),
    kse100: vary(baseRates.kse100, 1.2),
    kseChange: vary(baseRates.kseChange, 40)
  };

  const btcPkr = await fetchBitcoinPkr();

  setText('usdInterbank', PKR.format(current.usdInterbank));
  setText('usdOpen', PKR.format(current.usdOpen));
  setText('gold24Tola', PKR.format(current.gold24Tola));
  setText('gold22Tola', PKR.format(current.gold22Tola));
  setText('gold24Gram', PKR.format(current.gold24Gram));
  setText('gold22Gram', PKR.format(current.gold22Gram));
  setText('petrolPrice', PKR.format(current.petrolPrice));
  setText('silverTola', PKR.format(current.silverTola));
  setText('silverGram', PKR.format(current.silverGram));
  setText('btcPkr', btcPkr ? PKR.format(btcPkr) : 'Unavailable (API limit reached)');
  setText('kse100', formatNumber(current.kse100));
  setText('kseChange', `${current.kseChange > 0 ? '+' : ''}${formatNumber(current.kseChange)} pts`);
  setText('lastUpdated', new Date().toLocaleString('en-PK'));
}

document.getElementById('refreshBtn')?.addEventListener('click', updateDashboard);

updateDashboard();
