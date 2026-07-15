const dark=document.getElementById("dark");
const light=document.getElementById("light");
var container=document.querySelector(".container");
var tabbtn=document.querySelectorAll(".tabbutton");
var additem=document.querySelector("#task-input");
var addbtn=document.querySelector("#addtask");
var completebtn=document.querySelector("#Completed");
var pendingbtn=document.querySelector("#Pending");
var allbtn=document.querySelector("#All");
var err=document.getElementById("inputerror");
var tasklist=document.getElementById("tasklist");
var stat=document.querySelector(".stats");
var prog=document.querySelector("#progress");
var promsg=document.querySelector(".progmsg");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let theme=localStorage.getItem("theme")||"light";

let completed_tasks=[];
applyTheme(theme);
var total=0,completed=0,w=0;

dark.addEventListener("click",function(){
    theme="dark";
     localStorage.setItem("theme","dark");
    applyTheme(theme);
});

light.addEventListener("click",function(){
     theme="light";
      localStorage.setItem("theme","light");
    applyTheme(theme);
    
});
function applyTheme(theme)
{   if(theme=="dark")
{
    container.style.backgroundColor="black";
    for(let i=0;i<3;i++)
      tabbtn[i].style.color="white";
}
else {
     container.style.backgroundColor="white";
    for(let i=0;i<3;i++)
      tabbtn[i].style.color="black";
}
     
}
showpendingtab();

addbtn.addEventListener("click",function(){
   
    if ((additem.value==null)||(additem.value==""))
    {
        err.innerText="Enter your Task";
    }
    else
    {
        tasks.push({text:additem.value,completed:false});
       saveTasks();
        console.log(tasks);
        showpendingtab();
        err.innerText="";
        
    }
    additem.value="";
    
      status();  
});




function displaytask(task)
{
    tasklist.innerHTML="";
    for(let i=0;i<task.length;i++)
    {
    var item=document.createElement("li");
    console.log(item);
    item.innerHTML = `
    <input type="checkbox" class="taskitem">
    <span class="message"></span>
    <span>
        <button class="editbtn">
            <img src="images/pen.png" alt="edit">
        </button>
    </span>
    <span>
        <button class="deletebtn">
            <img src="images/bin.png" alt="delete">
        </button>
    </span>`;
    console.log(item);
    let message=item.querySelector(".message");
    console.log(message);
     message.innerHTML=(task[i].text);
      tasklist.appendChild(item);
    let checkbox=item.querySelector(".taskitem");
     console.log(checkbox);
     if(task[i].completed===true)
        checkbox.checked = true
     let editbtn=item.querySelector(".editbtn");
     let deletebtn=item.querySelector(".deletebtn");
  
    checkbox.addEventListener("click", function ()
     {
        
        console.log("Checked:", this.checked);
        if(this.checked===true)
        {
        task[i].completed=true;
        message.style.textDecoration="line-through";
        console.log("set timeout enter");
             // setTimeout(() => {
            // displaytask(tasks.filter(tasks => tasks.completed === false));
                 // }, 1000);
        setTimeout(displaytask,1000,task.filter(obj=>obj.completed===false));
         console.log("set timeout end"); 
           let index=tasks.indexOf(task[i]);
          tasks[index].completed=task[i].completed;
         saveTasks();
         status();
        } 
        if(this.checked===false)
        {
           task[i].completed=false; 
            message.style.textDecoration="line-through";
            console.log("set timeout enter");
             setTimeout(displaytask,1000,task.filter(obj=>obj.completed===true));
         console.log("set timeout end"); 
          let index=tasks.indexOf(task[i]);
          tasks[index].completed=task[i].completed;
         saveTasks();
            status();
        }
    });
    editbtn.addEventListener("click",function(){
        task[i].text=prompt("Edit your task here:");
        message.innerHTML=(task[i].text);
        let index=tasks.indexOf(task[i]);
        tasks[index].text=task[i].text;
        saveTasks();
        console.log(task);
    });
   deletebtn.addEventListener("click",function(){
        
        alert("deleting your "+task[i].text+" task");
        
        console.log(task);
        
        let index=tasks.indexOf(task[i]);
        tasks.splice(index,1);
        task.splice(i,1);
        displaytask(task);
        saveTasks();
        status();
    });
    console.log(tasklist);
    console.log(task);
    }
}

completebtn.addEventListener("click",function()
{ 
   completebtn.classList.add("active");
    pendingbtn.classList.remove("active");
   allbtn.classList.remove("active");
    displaytask(tasks.filter(obj=>obj.completed===true));
    status();
});
pendingbtn.addEventListener("click",showpendingtab);
function showpendingtab()
{
   pendingbtn.classList.add("active");
   completebtn.classList.remove("active");
   allbtn.classList.remove("active");
    displaytask(tasks.filter(obj=>obj.completed===false));
    status();
}
 
allbtn.addEventListener("click",function()
{
  allbtn.classList.add("active");
  completebtn.classList.remove("active");
  pendingbtn.classList.remove("active");
     tasklist.innerHTML="";
    for(let i=0;i<tasks.length;i++)
    {
    var item=document.createElement("li");
    console.log(item);
    item.innerHTML = `
    <input type="checkbox" class="taskitem">
    <span class="message"></span>
    <span>
        <button class="editbtn">
            <img src="images/pen.png" alt="edit">
        </button>
    </span>
    <span>
        <button class="deletebtn">
            <img src="images/bin.png" alt="delete">
        </button>
    </span>`;
    console.log(item);
    let message=item.querySelector(".message");
    console.log(message);
     message.innerHTML=(tasks[i].text);
      tasklist.appendChild(item);
    let checkbox=item.querySelector(".taskitem");
     console.log(checkbox);
     if(tasks[i].completed===true)
        checkbox.checked = true
     let editbtn=item.querySelector(".editbtn");
     let deletebtn=item.querySelector(".deletebtn");
  
    checkbox.addEventListener("click", function ()
     {
        
        console.log("Checked:", this.checked);
        if(this.checked===true)
        {
        tasks[i].completed=true;
        saveTasks();
        status();
        } 
        if(this.checked===false)
        {
           tasks[i].completed=false; 
           saveTasks();
           status();
        }
    });
    editbtn.addEventListener("click",function(){
        tasks[i].text=prompt("Edit your task here:");
        message.innerHTML=(tasks[i].text);
        saveTasks();
        console.log(tasks);
    });
   deletebtn.addEventListener("click",function(){
        
        alert("deleting your "+tasks[i].text+" task");
        tasks.splice(i,1);
        console.log(tasks);
        displaytask(tasks);
        status();
    });
    console.log(tasklist);
    console.log(tasks);
    }
});
function status()
{
total=tasks.length;
completed_tasks=tasks.filter(tasks=>tasks.completed===true);
completed=completed_tasks.length;
stat.innerHTML=""+completed+" / "+total+"";
w=100*(completed/total);
prog.style.width=w+"%";
if(w>0)
{
    promsg.innerHTML="Keep it up!";
}
else{
    promsg.innerHTML="";
}
return;
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
