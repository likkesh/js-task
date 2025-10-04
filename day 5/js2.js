let name=prompt("Enter your Name");
let email=prompt("Enter email");
let age=prompt("Enter your Age");

if(age>=12 && name && email ){
    alert("you can participitate in the quiz");
    let score=0;
    const questions = [
        {q: "Q1: What is the capital of India?\n1. New Delhi\n2. Salem\n3. Kochi", a: "1"},
        {q: "Q2: What is 25-20?\n1.6\n2.5\n3.4", a: "2"},
        {q: "Q3: Which is a district?\n1. Kerala\n2. Goa\n3. Hyderabad", a: "3"},
        {q: "Q4: What is 10 + 5?\n1. 15\n2. 20\n3. 25", a: "1"},
        {q: "Q5: Which is a programming language?\n1. Python\n2. Snake\n3. Cobra", a: "1"},
        {q: "Q6: What is 9*9?\n1. 81\n2. 72\n3. 79", a: "1"},
        {q: "Q7: What color is the sky?\n1. Blue\n2. Green\n3. Red", a: "1"},
        {q: "Q8: Which is a fruit?\n1. Apple\n2. Carrot\n3. Potato", a: "1"},
        {q: "Q9: What is 50/5?\n1. 5\n2. 10\n3. 15", a: "2"},
        {q: "Q10: Which is a mammal?\n1. Whale\n2. Shark\n3. Octopus", a: "1"}
    ];
    const shuffled=questions.sort(()=>0.5-  Math.random());
    const selected = shuffled.slice(0,3);
    for (let i=0;i<selected.length;i++){
        let userAnswer=prompt(selected[i][Object.keys(selected[i])[0]]);
        if(userAnswer===selected[i].a){
            score++;
        }
    }
    
    
    let totalMarks = 3;
    let percentage = +((score / totalMarks) * 100);
    let grade = '';
    if (percentage >= 80) {
        grade = 'A';
    } else if (percentage >= 60) {
        grade = 'B';
    } else if (percentage >= 40) {
        grade = 'C';
    } else {
        grade = 'D';
    }



    alert("Score: " + score + "/3\nPercentage: " + Math.round(percentage) + "%\nGrade: " + grade);



    const userInfo = {
    name: name,
    email: email,
    Age: age,
    Score: score,
    Percentage:Math.round(percentage),
    Grade: grade
};



alert(JSON.stringify(userInfo));






}
else{
    alert ("Invalid input");
}