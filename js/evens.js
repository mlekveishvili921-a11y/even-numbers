let answer = prompt('რამდენამდე დავბეჭდოთ ლუწი რიცხვები? (2–1000)');
let limit = Number(answer);

while (answer !== null && !(limit >= 2 && limit <= 1000)) {
    answer = prompt('ჩაწერე რიცხვი 2-დან 1000-მდე:');
    limit = Number(answer);
}

if (answer === null) {
    console.log('დათვლა გაუქმდა');
} else {
    let line = '';
    let count = 0;
    let sum = 0;

    for (let i = 2; i <= limit; i += 2) {
        line += `${i} `;
        count++;
        sum += i;
    }
    console.log(`ლუწი რიცხვები 1-დან ${limit}-მდე:`);
    console.log(line.trim());
    console.log(`რაოდენობა: ${count}, ჯამი: ${sum}`);
    alert(`1-დან ${limit}-მდე ${count} ლუწი რიცხვია, მათი ჯამი ${sum}-ია`);
}