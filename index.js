const bankAccount = {
  ownerName:'Аліна',
  accountNumber:1234,
  balance:100,

  deposit:function() {
    const amount = parseFloat(prompt('Введіть суму для поповнення:'));
    this.balance += amount;
    alert(`Рахунок поповнено на ${amount} грн. Поточний баланс: ${this.balance} грн.`);
  },

  withdraw:function() {
    const amount = parseFloat(prompt('Введіть суму для зняття:'));
    this.balance -= amount;
    alert(`Знято ${amount} грн. Поточний баланс: ${this.balance} грн.`);
  }
}
if (confirm('Бажаєте поповнити рахунок?')) {
  bankAccount.deposit();
} else if (confirm('Бажаєте зняти кошти?')) {
  bankAccount.withdraw();
} else {
  alert(`Баланс вашого рахунку: ${bankAccount.balance} грн.`);
}
// Створіть об'єкт "weather" з властивостями "temperature", "humidity", "windSpeed".
//  Додайте до об'єкту метод, який повертає "true", якщо температура нижче 0 градусів Цельсія, 
// та "false", якщо температура вище або рівна 0 градусів Цельсія. Температуру потрібно отримати 
// з prompt(). Якщо метод повернув "true" вивести повідомлення “температура нижче
//  0 градусів Цельсія” і навпаки
const weather = {
  temperature: 0,
  humidity:1,
  windSpeed:7,

  checkWeather:function () {
    this.temperature = Number(prompt("Ваша температура"));

    if (isNaN(this.temperature)) {
      alert("Введіть коректне число");
      return;
    }

    if (this.temperature < 0 ) {
      console.log(true);
      alert(`Температура нижче 0 градусів Цельсія`);
    }
    else {
      console.log(false);
      alert(`Температура вище 0 градусів Цельсія`);
    }
  },
}
weather.checkWeather();
// // Створіть об’єкт "user", який буде мати властивості "name", "email",
// //  "password". Додайте метод "login", який буде перевіряти правильність
// //   введеного email та password. 
const user = {
  name: 'Alina',
  email: 'alina@gmail.com',
  password: 123456,

  login:function () {
    const inputEmail = prompt('Введіть ваш email:');
    const inputPassword = Number(prompt('Введіть ваш пароль:'));
    if (!inputEmail.includes('@')) {
      alert(`Ваш email повинен містити @`)
      return
    }
     if (inputEmail === this.email && inputPassword === this.password) {
      alert(`Вітаємо, ${this.name}`);
    } else {
      alert('Невірний email або пароль');
    }
  },
}
user.login();
// Створіть об'єкт "movie" з властивостями "title", "director", "year", "rating". 
// Додайте до об'єкту метод, який повертає "true", якщо рейтинг фільму вище 8, та "false", 
// якщо рейтинг фільму 8 або нижче. Вивести значення властивостей в консоль. 
const movie = {
  title: 'To the stars',
  director: 'Max',
  year: 2002,
  rating: 9,

  checkMovie:function () {
    if (Number(this.rating) > 8) {
      console.log(true);
    }
    else {
      console.log(false);
    }
  },
}
movie.checkMovie();