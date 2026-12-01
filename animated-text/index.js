const heading = document.querySelector(".animated-heading");
const text = heading.textContent;
heading.textContent = "";

text.split("").forEach((char, index) => {

    setTimeout(() => {
        heading.textContent += char;
    }, 100 * index)

})