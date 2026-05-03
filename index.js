let maindiv=createMainDiv();
document.body.appendChild(maindiv);
let currentDiv=null;
function createMainDiv(){
let mainDiv=document.createElement('div');
mainDiv.id='main-div';
mainDiv.style.border='2px solid black';
mainDiv.style.height='800px';
mainDiv.style.width='1280px';
mainDiv.style.backgroundColor='MistyRose';
let label=createlabel();
mainDiv.appendChild(label);
let b1=createbtn1();
mainDiv.appendChild(b1);
let h1=createh1();
mainDiv.appendChild(h1);
let label1=createlabel1();
mainDiv.appendChild(label1);
let input1=createinput1();
mainDiv.appendChild(input1);
let text=createtext();
mainDiv.appendChild(text);
let b2=createbtn2();
mainDiv.appendChild(b2);
let input=createinput();
mainDiv.appendChild(input);
let leftDiv=createLeftDiv();
mainDiv.appendChild(leftDiv);
let rightDiv=createRightDiv();
mainDiv.appendChild(rightDiv);
return mainDiv;
}
function createlabel() {
let label=document.createElement('div');
label.innerText='Discussion Portal..';
label.style.fontSize='40px';
label.style.width='100%';
label.style.backgroundColor='LightSkyBlue';
return label;
}
function createbtn1() {
let b1=document.createElement('button');
b1.innerText='New Question Form';
b1.style.position='absolute';
b1.style.height='40px';
b1.style.width='250px';
b1.style.marginLeft='10px';
b1.style.top='12%';
b1.style.backgroundColor='LightSteelBlue';
b1.onclick=()=>{
let rightDiv=document.getElementById('rightdiv');
rightDiv.style.display='none';
}
return b1;
}
function createinput() {
let input=document.createElement('input');
input.placeholder='Search questions..';
input.style.position='absolute';
input.style.height='30px';
input.style.width='250px';
input.style.marginLeft='270px';
input.style.top='12%';
input.style.backgroundColor='WhiteSmoke';
input.oninput=searchQuestions;
return input;
}
function createLeftDiv() {
let leftDiv=document.createElement('div');
leftDiv.id='leftdiv';
leftDiv.style.position='absolute';
leftDiv.style.left='20px';
leftDiv.style.height='665px';
leftDiv.style.width='600px';
leftDiv.style.border='2px solid black';
leftDiv.style.top='20%';
leftDiv.style.backgroundColor='Lavender';
return leftDiv;
}
function createh1() {
let h1=document.createElement('h1');
h1.style.position='absolute';
h1.innerText='Welcome To The Discussion Portal !';
h1.style.marginLeft='700px';
h1.style.top='120px';
return h1;
}
function createlabel1() {
let label1=document.createElement('label');
label1.id='label1';
label1.innerText='Enter subject and question to get started..';
label1.style.position='absolute';
label1.style.marginLeft='710px';
label1.style.top='190px';
return label1;
}
function createinput1() {
let input1=document.createElement('input');
input1.id='input1';
input1.placeholder='Subject..';
input1.style.position='absolute';
input1.style.marginLeft='710px';
input1.style.height='30px';
input1.style.width='250px';
input1.style.top='220px';
input1.style.backgroundColor='WhiteSmoke';
return input1;
}
function createtext() {
let text=document.createElement('textarea');
text.id='text';
text.placeholder='Question..';
text.style.position='absolute';
text.style.marginLeft='710px';
text.style.height='100px';
text.style.width='450px';
text.style.top='270px';
text.style.backgroundColor='WhiteSmoke';
return text;
}
function createbtn2() {
let b2=document.createElement('button');
b2.innerText='Submit';
b2.style.position='absolute';
b2.style.marginLeft='710px';
b2.style.height='30px';
b2.style.width='100px';
b2.style.top='400px';
b2.style.left='350px';
b2.style.backgroundColor='LightSteelBlue';
b2.onclick=()=>{
let input1Val=document.getElementById('input1').value.trim();
let textVal=document.getElementById('text').value.trim();
if (input1Val==='' || textVal==='') {
alert("Input boxes can't be empty");
} 
else {
let questions=JSON.parse(localStorage.getItem('questions'))||[];
questions.push({ subject: input1Val, question: textVal, responses:[]});
localStorage.setItem('questions', JSON.stringify(questions));
let d=createtasks(input1Val, textVal);
document.getElementById('leftdiv').appendChild(d);
}
document.getElementById('input1').value='';
document.getElementById('text').value='';
}
return b2;
}
function createtasks(subject, question) {
let div2=document.createElement('div');
div2.innerHTML=subject+'<br><br>'+ question;
div2.style.padding='10px';
div2.style.border='2px solid black';
div2.style.backgroundColor='LightGray';
div2.style.marginBottom='10px';
div2.onclick=()=>{
currentDiv=div2;
showRightPanel(subject, question);
}
return div2;
}
function createRightDiv() {
let rightDiv=document.createElement('div');
rightDiv.id='rightdiv';
rightDiv.style.position='absolute';
rightDiv.style.left='650px';
rightDiv.style.top='9%';
rightDiv.style.height='720px';
rightDiv.style.width='620px';
rightDiv.style.border='2px solid black';
rightDiv.style.backgroundColor='Lavender';
rightDiv.style.display='none';
rightDiv.style.padding='5px';
return rightDiv;
}
function showRightPanel(title, description) {
let rightDiv=document.getElementById('rightdiv');
rightDiv.style.display='block';
rightDiv.innerHTML='';
let div1=document.createElement('div');
div1.innerHTML=title+'<br>'+description;
div1.style.border='2px solid black';
div1.style.backgroundColor='lightgrey';
div1.style.height='30px';
div1.style.padding='10px';
rightDiv.appendChild(div1);
let b3=createb3(title, description);
rightDiv.appendChild(b3);
let label2=createlabel2();
rightDiv.appendChild(label2);
let div4=creatediv4();
rightDiv.appendChild(div4);
let questions=JSON.parse(localStorage.getItem('questions')) || [];
let found=questions.find(q => q.subject === title && q.question === description);
if (found && found.responses.length > 0) {
div4.innerHTML='';
found.responses.forEach(r => {
let div3=document.createElement('div');
div3.id='div3';
div3.style.border='2px solid black';
div3.innerHTML=r.name+'<br>'+r.comment;
div3.style.height='40px';
div3.style.backgroundColor='LightGray';
div3.style.padding = '10px';
div4.appendChild(div3);
})
}
let label3=createlabel3();
rightDiv.appendChild(label3);
let input2=createinput2();
rightDiv.appendChild(input2);
let text1=createtext1();
rightDiv.appendChild(text1);
let b4=createb4(title, description);
rightDiv.appendChild(b4);
}
function createb3(subject, question) {
let b3=document.createElement('button');
b3.style.marginLeft='480px';
b3.style.height='30px';
b3.style.marginTop='3px';
b3.style.width='100px';
b3.innerText='Resolve';
b3.style.backgroundColor='LightSteelBlue';
b3.onclick=()=>{
if (currentDiv) {
currentDiv.remove();
}
let questions=JSON.parse(localStorage.getItem("questions")) || [];
questions=questions.filter(q => !(q.subject === subject && q.question === question));
localStorage.setItem("questions", JSON.stringify(questions));
document.getElementById('rightdiv').style.display='none';
}
return b3;
}
function createlabel2() {
let label2=document.createElement('h3');
label2.style.marginTop='10px';
label2.innerText='Responses';
return label2;
}
function createlabel3(){
let label3=document.createElement('h3');
label3.style.marginTop='15px';
label3.innerText='Add Response..';
return label3;
}
function createinput2() {
let input2=document.createElement('input');
input2.placeholder='Enter Name';
input2.id='input2';
input2.style.height='30px';
input2.style.marginTop='10px';
input2.style.width='90%';
input2.style.backgroundColor='WhiteSmoke';
return input2;
}
function createtext1() {
let text1=document.createElement('textarea');
text1.placeholder='Enter Comment';
text1.id='text1';
text1.style.marginTop='10px';
text1.style.width='95%';
text1.style.height='110px';
text1.style.backgroundColor='WhiteSmoke';
return text1;
}
function createb4(subject, question) {
let b4=document.createElement('button');
b4.innerText='Submit';
b4.style.marginTop='5px';
b4.style.marginLeft='460px';
b4.style.height='30px';
b4.style.width='100px';
b4.style.backgroundColor='LightSteelBlue';
b4.onclick=()=>{
let input2Val=document.getElementById('input2').value.trim();
let text1Val=document.getElementById('text1').value.trim();
if (input2Val==='' || text1Val==='') {
alert("Input boxes can't be empty");
}
else {
let questions=JSON.parse(localStorage.getItem("questions")) || [];
for (let q of questions) {
if (q.subject === subject && q.question === question) {
q.responses.push({ name: input2Val, comment: text1Val });
break;
}
}
localStorage.setItem("questions", JSON.stringify(questions));
showRightPanel(subject, question);
}
document.getElementById('input2').value='';
document.getElementById('text1').value='';
}
return b4;
}
function creatediv4() {
let div4=document.createElement('div');
div4.id='div4';
div4.style.border='2px solid black';
div4.style.backgroundColor='LightGray';
div4.style.overflowY='auto';
div4.style.width='95%';
div4.style.marginTop='10px';
div4.style.height='120px';
div4.innerHTML='<h1>No Comments..</h1>';
return div4;
}
function searchQuestions() {
let val=document.querySelector('input[placeholder="Search questions.."]').value.trim().toLowerCase();
let div=document.getElementById('leftdiv');
div.innerHTML='';
let questions=JSON.parse(localStorage.getItem("questions")) || [];
let filtered=questions.filter(q => q.subject.toLowerCase().includes(val) || q.question.toLowerCase().includes(val));
if (filtered.length === 0) {
div.innerHTML='<h3 style="text-align:center;margin-top:30px;font-size:30px;">No Match Found</h3>';
} 
else {
filtered.forEach(q=>{
let task=createtasks(q.subject, q.question);
div.appendChild(task);
})
}
}
window.onload=function () {
let questions=JSON.parse(localStorage.getItem("questions")) || [];
questions.forEach(q=>{
let d=createtasks(q.subject, q.question);
document.getElementById('leftdiv').appendChild(d);
})
}
