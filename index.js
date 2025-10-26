#! /usr/bin/env node
import inquirer from "inquirer";
import chalk from "chalk";
// print welcome message :
console.log(chalk.hex("ff8c00") `\n \t xxxxxxxxxxxxxxx============xxxxxxxxxxxxxxxxxxxx============xxxxxxxxxxxxxxx`);
console.log(chalk.hex("ffd700") `\n \t    xxxxxxxxxx========== WELCOME TO FITNESS TIME ==========xxxxxxxxxx`);
console.log(chalk.hex("ff8c00") `\n \txxxxxxxxxxxxxxx============xxxxxxxxxxxxxxxxxxxx============xxxxxxxxxxxxxxx`);
var exercies;
(function (exercies) {
    exercies["Squat"] = "Squat";
    exercies["Donkey_Kick"] = "Donkey Kick";
    exercies["Push_up"] = "Push Up";
    exercies["Side_Lunge"] = "Side Lunge";
    exercies["Pull_Ups"] = "Pull Ups";
})(exercies || (exercies = {}));
var Trainer;
(function (Trainer) {
    Trainer["hafsa"] = "Hafsa";
    Trainer["muskan"] = "Muskan";
    Trainer["dua"] = " Dua";
    Trainer["kinza"] = "Kinza";
    Trainer["noor_bano"] = "Noor Bano";
})(Trainer || (Trainer = {}));
async function main() {
    const userInput = await inquirer.prompt([
        {
            type: "input",
            name: "userName",
            message: chalk.hex('ff7f50').bold("\n Please enter your good name"),
        },
        {
            type: "list",
            name: "question1",
            message: chalk.hex('ff7f50').bold("\n What kind of aerobic exercies do you get in you daily life?"),
            choices: [
                exercies.Squat,
                exercies.Donkey_Kick,
                exercies.Push_up,
                exercies.Side_Lunge,
                exercies.Pull_Ups,
            ],
        },
        {
            type: "list",
            name: "question2",
            message: chalk.hex('ff7f50').bold("\n Select your favourit trainer?"),
            choices: [
                Trainer.hafsa,
                Trainer.muskan,
                Trainer.dua,
                Trainer.kinza,
                Trainer.noor_bano,
            ],
        },
        {
            type: "list",
            name: "question3",
            message: chalk.hex('ff7f50').bold("\n Which day would you like to select for your exercies?"),
            choices: [
                "Monday",
                "Tuesday",
                "Wednessday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunaday",
            ],
        },
        {
            type: "list",
            name: "question4",
            message: chalk.hex('ff7f50').bold("\n What time of the day is best for exercing?"),
            choices: [
                "9:00 AM - 10:00 AM",
                "11:00 AM - 12:00 AM",
                "1:00 AM - 2:00 AM",
                "3:00 AM - 4:00 AM",
                "7:00 AM - 8:00 AM",
            ],
        },
    ]);
    // destructing
    const { userName, question1, question2, question3, question4 } = userInput;
    // console.log(userInput);
    console.log(chalk.hex('f0e68c').bold.italic(`\n     GYM Schedule for: ${userName}
  Your Selected Exercies : ${question1}
  with Great Trainer: ${question2}
  on  ${question3} at ${question4} `));
    console.log(chalk.hex("ffd700") `\n \t    xxxxxxxxxx========== THANK YOU FOR COMMING ==========xxxxxxxxxx`);
}
main();
