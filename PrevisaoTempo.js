import dotenv from "dotenv";
dotenv.config({ quiet: true });

import readline from "readline";

const q1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


async function chamaApi(city) {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.API_KEY}&units=metric`;

    const resp = await fetch(url);

    if (!resp.ok) {
        console.log("Erro na requisição:", resp.status);
        return;
    }

    const data = await resp.json();
    console.log(data);
}

q1.question("Digite a localização (cidade, sigla do país): ", async (city) => {

    await chamaApi(city);

    q1.close();
});