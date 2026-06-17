// Задача 1. Вивести рядки, у яких є цифри
{
  const arr: string[] = ["hello", "abc123", "world", "test5", "JavaScript"];

  const reg: RegExp = /\d/;

  for (const str of arr) {
    if (reg.test(str)) {
      console.log(str);
    }
  }
}
// Задача 2. Вивести рядки без цифр
{
  const arr: string[] = ["hello", "abc123", "world", "test5", "JavaScript"];

  const reg: RegExp = /\d/;

  for (const str of arr) {
    if (!reg.test(str)) {
      console.log(str);
    }
  }
}
// Задача 3. Рядки з голосними літерами
{
  const arr: string[] = [
    "hello",
    "abc123",
    "world",
    "test5",
    "JavaScript",
    "llllll",
  ];

  const reg: RegExp = /[aeiou]/i;

  for (const str of arr) {
    if (reg.test(str)) {
      console.log(str);
    }
  }
}

// Задача 4. Рядки без голосних
{
  const arr: string[] = [
    "hello",
    "abc123",
    "world",
    "test5",
    "JavaScript",
    "llllll",
  ];

  const reg: RegExp = /[aeiou]/i;

  for (const str of arr) {
    if (!reg.test(str)) {
      console.log(str);
    }
  }
}
// Задача 5. Є цифра 1 або 3
{
  const arr: string[] = [
    "hello",
    "abc123",
    "world",
    "test5",
    "JavaScript",
    "llllll3",
  ];

  const reg: RegExp = /[13]/;

  for (const str of arr) {
    if (reg.test(str)) {
      console.log(str);
    }
  }
}

// Задача 6. Знайти всі числа в тексті
{
  const text: string = "Я маю 12 собаку і 2 коти і одну пташку";

  const numbers: string[] | null = text.match(/\d+/g);

  console.log(numbers);
}
// Задача 7. Знайти знаки пунктуації
{
  const text: string = "Привіт! Як ти? Добре, дякую.";

  const punctuation: string[] | null = text.match(/[.,?!;:]/g);

  console.log(punctuation);
}
// Задача 8. Розділити текст за розділовими знаками
{
  const text: string = "Як ти? Як так, Потрібно!";

  const parts: string[] = text.split(/[.,?!;:]/).filter((item) => item.trim());

  for (const part of parts) {
    console.log(part.trim());
  }
}
// Задача 9. Знайти дату формату dd.mm.yyyy
{
  const text: string = "Моя дата народження 15.08.2005.";

  const date: RegExpMatchArray | null = text.match(/\b\d{2}\.\d{2}\.\d{4}\b/);

  console.log(date);
}
// Задача 10. Порахувати двоцифрові числа
{
  const text: string =
    "Мені 18 років, брату 25, а сестрі 7. Також є числа 99 і 100.";

  const numbers: string[] | null = text.match(/\b\d{2}\b/g);

  console.log(numbers ? numbers.length : 0);
}
// Задача 11. Знайти номери банківських карток
{
  const text: string = "4142-3433-2323-3434 1111222233334444 1234-567";

  const cards: string[] | null = text.match(
    /\b(?:\d{4}-){3}\d{4}\b|\b\d{16}\b/g,
  );

  console.log(cards);
}
// Задача 12. Перевірити чи сайт урядовий
{
  const site: string = "https://company.gov.ua";

  console.log(site.includes("gov"));
}
// Задача 13. Знайти роки від 2020 до 2049
{
  const text: string = "У 2019 році, потім у 2023, 2035, 2049 і 2050 роках.";

  const years: string[] | null = text.match(/\b20[2-4]\d\b/g);

  console.log(years);
}
// Задача 14. Перевірити номер Київстар
{
  const phone: string | null = prompt("Введіть номер");

  if (phone) {
    console.log(/^(\+380|0)(67|68|96|97|98)\d{7}$/.test(phone));
  }
}
// Задача 15. Замінити пробіли між прізвищем та ім'ям на дефіс
{
  const fullName: string = "Шевченко   Тарас";

  const result: string = fullName.replace(/\s+/g, "-");

  console.log(result);
}
// Задача 16. Отримати формат місяць/рік
{
  const date: string | null = prompt("Введіть дату (день.місяць.рік)");

  if (date) {
    const parts: string[] = date.split(".");

    const result: string = `${parts[1]}/${parts[2]}`;

    console.log(result);
  }
}
