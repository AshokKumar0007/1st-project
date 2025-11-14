const data = [
    {
        name: "Sarah Newman",
        role: "Envato Market",
        text: "creative agency stands out with their exceptional talent and expertise.   Their ability  to  think outside the box and bring unique ideas to life is truly impressive.With meticulous  attention  to detail, they consistently deliver visually stunning and impactful work."

    },
    {
        name: "Rachel Martin",
        role: "Envato Market",
        text: "I had the pleasure of working with this creative agency, and I must say, they truly impressed me. They consistently think outside the box, resulting in impressive and impactful work. I highly recommend this agency for their consistent delivery of exceptional creative solutions."
    },
    {
        name: "Chris Walker",
        role: "Envato Market",
        text: "creative agency stands out with their exceptional talent and expertise.   Their ability  to  think outside the box and bring unique ideas to life is truly impressive.With meticulous  attention  to detail, they consistently deliver visually stunning and impactful work."

    },

    {
        name: "Daniel Scott",
        role: "Envato Market",
        text: "creative agency stands out with their exceptional talent and expertise.   Their ability  to  think outside the box and bring unique ideas to life is truly impressive.With meticulous  attention  to detail, they consistently deliver visually stunning and impactful work."

    },
    {
        name: "Adam Parker",
        role: "Entrepreneur",
        text: "I had the pleasure of working with this creative agency, and I must say, they truly impressed me. They consistently think outside the box, resulting in impressive and impactful work. I highly recommend this agency for their consistent delivery of exceptional creative solutions."

    }
];

function showReview(i) {
    document.querySelectorAll(".profile").forEach(p => p.classList.remove("active"));
    document.querySelectorAll(".profile")[i].classList.add("active");

    document.getElementById("name").innerText = data[i].name;
    document.getElementById("role").innerText = data[i].role;
    document.getElementById("text").innerText = data[i].text;
}
