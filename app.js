//////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 🟢 1️ ძებნა მასივში
// let phones = ["iPhone", "Samsung", "Xiaomi", "Nokia"];
// შეამოწმე Array.isArray(phones)
// მომხმარებლისგან მიიღე მოდელი prompt-ით
// გამოიყენე includes() და indexOf()
// დაბეჭდე არსებობს თუ არა და მისი ინდექსი

// შესრულებული #1

// let phones = ["iPhone", "Samsung", "Xiaomi", "Nokia"];

// console.log(Array.isArray(phones));

// let model = prompt("აირჩიეთ მოდელი:");

// let lowerPhones = phones.map((p) => p.toLowerCase());
// let lowerModel = model.toLowerCase();

// if (lowerPhones.includes(lowerModel)) {
//   document.write(`არსებობს! ინდექსი: ${lowerPhones.indexOf(lowerModel)}`);
// } else {
//   document.write("არ არსებობს");
// }

//////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 🟢 2 გაერთიანება
// let categories = [
//   ["Milk", "Cheese"],
//   ["Apple", "Banana"],
//   ["Water"]
// ];
// შექმენი ასლი structuredClone() -ით
// ორიგინალი მასივი გააერთიანე  - გამოიყენე flat()
// დაალაგე sort()
// შემდეგ reverse()
// დაბეჭდე ორიგინალი და ასლი

// შესრულებული #2

// const categories = [["Milk", "Cheese"], ["Apple", "Banana"], ["Water"]];
// const categoriesClone = structuredClone(categories);

// const combined = categories.flat();
// combined.sort();
// combined.reverse();

// console.log(combined);   
// console.log(categoriesClone);


//////////////////////////////////////////////////////////////////////////////////////////////////////////////
