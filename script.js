const illusions = [
    { img: "illusion1.svg", options: ["Two faces", "A vase"], analysis: "You switch perspectives easily; you're adaptable and can see multiple viewpoints." },
    { img: "illusion2.svg", options: ["Straight lines", "Curved lines"], analysis: "You focus on patterns and structure; you are analytical and logical." },
    { img: "illusion3.svg", options: ["A young lady", "An old woman"], analysis: "You notice hidden details quickly; you are detail-oriented and observant." }
];

let index = 0;
let perceptionData = [];

function loadIllusion() {
    document.getElementById("illusion-img").src = illusions[index].img;
    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";
    document.getElementById("nextBtn").style.display = "none";

    illusions[index].options.forEach(option => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.onclick = () => {
            perceptionData.push({i:index,choice:option});
            // highlight selection
            Array.from(optionsDiv.children).forEach(b => b.style.opacity = '0.6');
            btn.style.opacity = '1';
            document.getElementById("nextBtn").style.display = "inline-block";
        };
        optionsDiv.appendChild(btn);
    });
}

function nextIllusion() {
    index++;
    if (index < illusions.length) loadIllusion();
    else showResult();
}

function showResult() {
    // Simple aggregate interpretation
    let analyses = [];
    perceptionData.forEach(d=>{
        analyses.push(illusions[d.i].analysis);
    });
    const unique = Array.from(new Set(analyses));
    document.getElementById("result").innerHTML =
        `<p><strong>Your visual perception summary</strong></p><p>${unique.join("<br>")}</p>`;
    document.getElementById("nextBtn").style.display = 'none';
    document.getElementById("options").innerHTML = '';
}

window.onload = loadIllusion;
