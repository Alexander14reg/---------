async function getData(name) {
    const response = await fetch(`https://api.agify.io/?name=${name}`);
    const data = await response.json();
    console.log(data);
    document.querySelector(
        "#result"
    ).textContent = `Ваш психологический возраст: ${data.age} лет`;
}
 
//отправка данных формы
document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    //получаем значение из поля ввода
    const name = document.querySelector("#username").value;
    if (name.trim() == "") return; //если имя не введено - преклащаем выполнение функции
    getData(name);
});