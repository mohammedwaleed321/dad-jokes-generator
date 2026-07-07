const text = document.getElementById("text");
async function generate() {
    const response = await fetch('https://api.api-ninjas.com/v1/dadjokes', {
        method: 'GET', 
        headers: {
            'X-Api-Key': 'gAfLGXGR4uJ7KYXHkebE4eaXiUTYfFnWPqpQY0in'
        }
    });
    const data = await response.json();
    text.textContent = data[0].joke;
}
function reload() {
    text.textContent = "";
}