let addTask=document.querySelector('button')
        addTask.addEventListener('click',()=>{
            let newList=document.createElement('li')
            let taskList=document.querySelector('#tasklist')
            taskList.appendChild(newList)
            newList.textContent=document.querySelector('#inputTask').value
            document.querySelector('#inputTask').value =""
            deleteTask(newList)
        })
        function deleteTask(newList){
            let deleteBtn= document.createElement('button')
        deleteBtn.textContent="Delete"
        deleteBtn.style="font-size:20px"
        newList.appendChild(deleteBtn)
        deleteBtn.addEventListener('click',()=>{
            newList.remove()
        })
        }
        