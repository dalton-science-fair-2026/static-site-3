const jsConfetti = new JSConfetti()

function createConfetti() {
    jsConfetti.addConfetti()
}

function fetchURL() {
    document.getElementById("axiosResult").innerText = "Fetching...";
    axios.get('https://pokeapi.co/api/v2/pokemon?limit=1&offset=0')
        .then(function (response) {
            // handle success
            console.log(response);
            document.getElementById("axiosResult").innerText = JSON.stringify(response.data);
        })
        .catch(function (error) {
            // handle error
            console.log(error);
        })
}