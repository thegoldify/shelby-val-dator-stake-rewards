const AI_STRATEGIES = [
    "Düşük riskli: Ödülleri her hafta stake ederek bileşik faizden yararlanın.",
    "Maksimum Kazanç: Ödülleri çekmeyin, 6 ay boyunca node üzerinde kilitleyin.",
    "Dengeli: Kazancın %50'sini nakite çevirin, %50'sini tekrar stake edin."
];

function getAIRecommendation(amount) {
    if (amount < 1000) return "Küçük miktar ile başlıyorsunuz, topluluk havuzlarını deneyin. " + AI_STRATEGIES[0];
    if (amount >= 1000 && amount < 10000) return "Orta ölçekli yatırımcı. " + AI_STRATEGIES[2];
    return "Balina statüsü! Kendi validatorünüzü kurmanız önerilir. " + AI_STRATEGIES[1];
}
