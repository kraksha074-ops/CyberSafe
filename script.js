
// Cyber Safety Tips

let tips = [
    "Never share your passwords or OTPs with anyone.",
    "Always check website addresses before entering personal details.",
    "Use different passwords for important accounts.",
    "Avoid clicking on suspicious links in emails and messages.",
    "Enable two-factor authentication for extra security.",
    "Keep your device and applications updated."
];

function showTip() {
    let randomIndex = Math.floor(Math.random() * tips.length);

    document.getElementById("tipText").innerText =
        tips[randomIndex];
}


// Threat Diagram Data

const threatData = {
    phishing: {
        title: "Phishing",
        image: "images/phishing.png"
    },

    malware: {
        title: "Malware",
        image: "images/malware.png"
    },

    password: {
        title: "Password Attacks",
        image: "images/password_attacks.png"
    },

    unsafe: {
        title: "Unsafe Websites",
        image: "images/unsafe_websites.png"
    }
};


// Open Threat Diagram

function openThreat(type) {
    const selectedThreat = threatData[type];

    if (!selectedThreat) return;

    document.getElementById("modalTitle").innerText =
        selectedThreat.title;

    document.getElementById("modalImage").src =
        selectedThreat.image;

    document.getElementById("threatModal").classList.add("show");
}


// Close Threat Diagram

function closeThreat() {
    document.getElementById("threatModal").classList.remove("show");
}
