const titles = [
    "Bioinformatics Scientist",
    "Plant Genomics",
    "Genomic Surveillance",
    "Clinical Research Operations",
    "Computational Biology",
    "Plant Biotechnology"
];

let index = 0;

setInterval(() => {
    index = (index + 1) % titles.length;
    document.getElementById("changing-text").textContent = titles[index];
}, 2500);