
window.generateQR = function () {
    const input = document.getElementById("qrInput").value.trim();
    const output = document.getElementById("qrOutput");

    if (!input) {
        alert("Please enter some text or a URL.");
        return;
    }

    if (typeof QRCode === "undefined") {
        alert("QR library not loaded. Check your internet connection.");
        return;
    }

    output.innerHTML = "";

    new QRCode(output, {
        text: input,
        width: 200,
        height: 200,
        colorDark: "#04123F",
        colorLight: "#FFFFFF",
        correctLevel: QRCode.CorrectLevel.H
    });
};

window.downloadQR = function () {
    const output = document.getElementById("qrOutput");
    const canvas = output.querySelector("canvas");

    if (!canvas) {
        alert("Generate a QR code first.");
        return;
    }

    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "TechChip-QR-Code.png";
    link.click();
};

window.formatText = function (type) {
    const input = document.getElementById("textInput");

    switch (type) {
        case "upper":
            input.value = input.value.toUpperCase();
            break;

        case "lower":
            input.value = input.value.toLowerCase();
            break;

        case "title":
            input.value = input.value.toLowerCase().replace(
                /\b\w/g,
                character => character.toUpperCase()
            );
            break;

        case "clean":
            input.value = input.value.replace(/\s+/g, " ").trim();
            break;
    }
};

window.copyText = async function () {
    const input = document.getElementById("textInput");

    if (!input.value.trim()) {
        alert("Enter some text first.");
        return;
    }

    try {
        await navigator.clipboard.writeText(input.value);
        alert("Text copied successfully!");
    } catch (error) {
        input.select();
        document.execCommand("copy");
        alert("Text copied!");
    }
};

window.convertUnit = function () {
    const input = document.getElementById("unitValue");
    const value = Number(input.value);
    const type = document.getElementById("unitType").value;
    const result = document.getElementById("conversionResult");

    if (input.value.trim() === "" || !Number.isFinite(value)) {
        result.textContent = "Please enter a valid number.";
        return;
    }

    const conversions = {
        "km-mi": value * 0.621371,
        "mi-km": value * 1.609344,
        "kg-lb": value * 2.204623,
        "lb-kg": value / 2.204623,
        "c-f": (value * 9 / 5) + 32,
        "f-c": (value - 32) * 5 / 9
    };

    result.textContent =
        "Result: " + Number(conversions[type].toFixed(4));
};

document.getElementById("year").textContent =
    new Date().getFullYear();
