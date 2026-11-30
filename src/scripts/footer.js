// wisdom array

const wisdomArray = [
    "When rolling a 1, try rolling better"
]

function getRandomWisdom() {
    const randomIndex = Math.floor(Math.random() * wisdomArray.length);
    return wisdomArray[randomIndex];
}

let wisdomFooter = getRandomWisdom();

module.exports = wisdomFooter;