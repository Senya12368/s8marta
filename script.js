let compliment = [
  "С 8 Марта, мамочка!",
  "Ты лучшая на свете",
  "Счастья тебе, родная",
  "Будь всегда красивой",
  "Люблю тебя, мамуля",
  "Солнышко наше ясное",
  "Здоровья и радости",
  "Самая нежная мама",
  "Цветов и улыбок",
  "Обнимаю крепко-крепко"
];

function generate(){
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;

    let RandomCompliment = compliment[Math.floor(Math.random() * compliment.length)]

    let message = `С 8 марта, ${role} ${name}💐 ${RandomCompliment}`;

    document.getElementById("output").innerText = message;
    createConffeti()
}

function createConffeti(){
    for (let i = 0; i < 30; i++){
        let conf = document.createElement("div");
        conf.className = "conffeti";

        conf.style.left = Math.random() * window.innerWidth + 'px';
        conf.style.animationDuration = (Math.random() * 3 + 2) + 's';

        document.body.appendChild(conf)
    }
}