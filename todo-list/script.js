let arr=[
   {task:"I want to eat",time:"7pm"},
   {task:"I want to sleep",time:"7pm"},
   {task:"I want to study",time:"7pm"},
   {task:"I want to work",time:"7pm"}
];

function display(){
    let trs="";
      for(let ind in arr){
        trs+=`
        <tr>
           <td>${arr[ind].task}</td>
           <td>${arr[ind].time}</td>
           <td><button onclick="EditTask(${ind});" type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal" >edit</button></td>
           <td><button onclick="deleteTask(${ind});">Delete</button></td>
        </tr>   
        `;
      }
      let table=`<table border="3">
          ${trs}
      </table>`;
      //console.log(table);
      
    

     let refElem= document.getElementById("ref");
     refElem.innerHTML=table;
}
display();

function deleteTask(ind){
    arr.splice(ind,1);
    display();
}

let i=0;
function EditTask(ind){
    i=ind;
 let taskElem=document.getElementById("taskText");
 let timeElem=document.getElementById("timeText");

 let storeArr=arr[ind];
 taskElem.value=storeArr.task;
 timeElem.value=storeArr.time;
 
}

function save(){
  let taskElem=document.getElementById("taskText");
  let timeElem=document.getElementById("timeText");
  
  let obj={
     task:taskElem.value,
     time:timeElem.value
  }
  arr[i]=obj;
  display();
}

function add(ind){
    i=ind;
  let taskElem=document.getElementById("addText");
  let timeElem=document.getElementById("addTime");

  let obj1={
     task:taskElem.value,
     time:timeElem.value
  }
  arr.push(obj1);
  display();
}