import { TasksRepository } from "./modules/tasks/tasks.repository"


const rep = new TasksRepository()

//console.log(rep.paginate())

const task1 = rep.create("Помыть полы")
const task2 = rep.create("Купить молоко")

//console.log("Tasks", task1, task2)

//console.log("Задача под номером 2", rep.findById(2))

//console.log(rep.existsById(2))

const updTask1 = rep.update(task1.id,"Выкинуть мусор")
const updTask2 = rep.update(task2.id,"Сходить в парк")

//console.log(updTask1,updTask2)

//const togleTask = rep.toggleCompleted(task1.id)

//console.log(togleTask?.completed)



