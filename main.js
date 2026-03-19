let index = 0;
function getBtn(text, className = "todoContainer__btn"){
    const btn = document.createElement('button')
    btn.textContent = text
    btn.classList.add(className)
    return btn
}

function getInput(placeholder, className = "todoContainer__input", type = "text"){
    const inputInfo = document.createElement('input')
    inputInfo.placeholder = placeholder
    inputInfo.classList.add(className)
    inputInfo.type = type
    return inputInfo
}

function getSpan(text, className="todoContainer__text"){
    const spanText = document.createElement('span')
    spanText.classList.add(className) 
    spanText.textContent = text
    return spanText
}

function getBlock(tag,className){
    const block =  document.createElement(tag)
    block.classList.add(className)
    return block
}

function getTask(text, className = "todoContainer__card"){
    const taskElement = document.createElement('li')
    taskElement.classList.add(className)

    const taskText = getSpan(text)

    const end = getBtn("Закончить")
    end.classList.add("todoContainer__btn--end")
    end.addEventListener("click", () =>{
        index++
        counterTasks.textContent = `Всего выполненных задач: ${index}`
        console.log(index);
        edit.remove()
        end.remove()
        taskElement.classList.add("todoContainer__card--end")
    })

    const del = getBtn("Удалить")
    del.classList.add("todoContainer__btn--del")
    del.addEventListener("click", () =>{
        taskElement.remove()
    })

    const edit = getBtn("Редактировать")
    edit.classList.add("todoContainer__btn--edit")
    edit.addEventListener("click", () =>{
        let newTask = prompt(`Вы изменяете задачу - ${taskText.textContent}`)
        taskText.textContent = newTask
    })

    taskElement.append(taskText,edit,end,del)

    return taskElement
}


const container = getBlock('div','todoContainer')
const box = getBlock('div','todoContainer__box')
const list = getBlock('ul', 'todoContainer__list')
const btn = getBtn('Вставить')
const counterTasks = getSpan(`Всего выполненных задач: 0`)
const taskInp = getInput("Введите таск")
btn.addEventListener('click', () =>{
    const task = getTask(taskInp.value)
    list.append(task)
    taskInp.value = ""
})

box.append(taskInp, btn, counterTasks)
container.append(box, list)
document.body.append(container)

