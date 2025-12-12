// 1-50 shob even number
{console.log( "নিচে ১-৫০ পর্যন্ত জোড় সংখ্যা")}
for (let i = 1; i <= 50; i++) 
{if ( i % 2=== 0) 
{console.log(i)} }

// 5 er namta 
{console.log( "নিচে ৫ এর নামতা")}
for (let i =5; i<= 50; i+=5)
{console.log(i)}

// 10-1 ulta number

{console.log("নিছে ১০-১ উল্টা সংখ্যা")}
let i = 10;
while (i >= 1) 
{console.log(i);i--;}

// --------do,,,while------
let j= 1;
do {console.log("I love JavaScript");j++;} 
while (j <= 5);

{console.log( "নিচে ১-২০ পর্যন্ত বিজোড় সংখ্যা")}
let n = 1;
do {if ( n % 2 !== 0) 
{console.log(n);} n++} 
while (n <= 20);

// ----------age-----------

let age = parseInt(prompt("give the Age Number:"));
if (age >= 18) 
{console.log("Adult");} 
else 
{console.log("Not Adult");}


// ----------num-------------

let num = parseFloat(prompt(" give the Number"));
if (num > 0) 
   {console.log("Positive");} 
else if (num < 0) 
   {console.log("Negative");} 
else 
   {console.log("Zero");}


// ---------grad-----------

let mark = parseFloat(prompt(" give the Mark number"));
if (mark >= 80) 
    {console.log("Grade: A");} 
else if (mark >= 60) 
    {console.log("Grade: B");} 
else if (mark >= 40) 
    {console.log("Grade: C");} 
else 
    {console.log("Grade: F");}



// ---------year---------

let year = parseInt(prompt("year?"));
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) 
{console.log("Leap Year");} 
else 
    {console.log("Not Leap Year");}



