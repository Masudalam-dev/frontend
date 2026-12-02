const heading = document.querySelector(".animated-heading");
const text = heading.textContent;

function animation() {
    heading.textContent = "";

    text.split("").forEach((char, index) => {

        setTimeout(() => {
            heading.textContent += char;
        }, 200 * index)

    })

    setTimeout(animation, text.length * 200 + 500);
}

animation();