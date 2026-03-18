function classifyConsumption() {
    const inputField = document.getElementById('kwhInput');
    const errorMsg = document.getElementById('errorMessage');
    const kwhValue = parseFloat(inputField.value);
    
    let category = "";
    let description = "";

    if (kwhValue < 0 || inputField.value === "") {
        errorMsg.style.display = "block";
        return;
    } else {
        errorMsg.style.display = "none";
    }

    if (kwhValue >= 0 && kwhValue <= 100) {
        category = "Lifeline Consumer";
        description = "Discounted electricity rates";
    } else if (kwhValue <= 200) {
        category = "Low Consumption";
        description = "Normal residential rate";
    } else if (kwhValue <= 300) {
        category = "Average Consumption";
        description = "Typical electricity usage";
    } else if (kwhValue <= 500) {
        category = "High Consumption";
        description = "Higher electricity usage";
    } else {
        category = "Very High Consumption";
        description = "Heavy electricity users";
    }

    window.alert(category + " : " + description);
}