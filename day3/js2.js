let score = 0;


let q1 = prompt("Q1: which city is known as manchester of south india?\n1. Chennai\n2. Coimbatore\n3. Madurai");
switch (q1) {
    case "2":
        score++;
        break;
}

let q2 = prompt("Q2: What is 5*5?\n1. 25\n2. 20\n3. 30");
switch (q2) {
    case "1":
        score++;
        break;
}

let q3 = prompt("Q3: Which is a fruit?\n1. Onion\n2. Apple\n3. Potato");
switch (q3) {
    case "2":
         score++;
        break;
}

alert("Your Final Score: " + score + "/3");