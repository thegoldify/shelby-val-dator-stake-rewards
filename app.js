document.addEventListener('DOMContentLoaded', () => {
    const calcSection = document.getElementById('calculator-section');
    calcSection.innerHTML = `
        <h2 class="text-xl font-bold mb-4">Ödül Hesaplayıcı</h2>
        <input type="number" id="amt" class="w-full p-2 bg-gray-900 rounded mb-4" placeholder="Miktar girin">
        <p class="text-sm text-gray-400">Sonuçlar aşağıda anlık güncellenir.</p>
        <div id="res" class="mt-4 text-green-400 font-mono"></div>
    `;

    document.getElementById('amt').addEventListener('input', (e) => {
        const val = e.target.value;
        const results = calculateRewards(val, SHELBY_CONFIG.defaultAPY);
        document.getElementById('res').innerHTML = `Yıllık: ${results.yearly.toFixed(2)} ${SHELBY_CONFIG.tokenSymbol}`;
        
        // AI'yı tetikle
        document.getElementById('ai-response').innerText = getAIRecommendation(val);
    });
});
