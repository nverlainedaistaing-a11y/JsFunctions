
let usernames = [
    "VerlaineDN",
    "SuperWinner",
    "CodeMaster",
    "WINNER2026",
    "JavaScriptDeveloper",
    "LuckyWinner"
];

let index = 0;

while (index < usernames.length) {
    let lowercaseUsername = usernames[index].toLowerCase();

    if (lowercaseUsername.includes("winner")) {
        console.log("We have a winner: " + usernames[index]);
    }

    index++;
}
