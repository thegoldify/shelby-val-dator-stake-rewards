function calculateRewards(amount, apy) {
    const yearly = (amount * apy) / 100;
    const monthly = yearly / 12;
    const daily = yearly / 365;
    return { yearly, monthly, daily };
}
