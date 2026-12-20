import { Axios } from "@/api/axiosInstance";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { errorToaster, successToaster } from "@/widget/toaster";
import { useProjectStore } from "./useProjectStore";

export const useTaskStore = create(persist((set, get) => ({
    tasks: useProjectStore.getState().selectedProject?.tasks || [],
    selectedTask: null,
    isCreatingTask: false,
    isEditingTask: false,
    pendingStatusChanges: {},


    setSelectedTask: (task) => {
        set({selectedTask: task})
        localStorage.setItem("selectedTask", task)
    },
    createTask: async (data) => {
        //send request to the backend to create 
        set({isCreatingTask: true})
        try {
            const res = await Axios.post("/api/task/create", data)
            successToaster("Task created Succesfully!", "", "X")
            set({tasks: [...get().tasks, res.data.createdTask]})
            useProjectStore.getState().setSelectedProject(res.data.newProject)
            localStorage.setItem("selectedTask", res.data)
            return true
        } catch (e) {
            console.log("Error in creating task", e)
            errorToaster(e?.response?.data?.message || e?.message || "Unable to create task. Please try again.")
            return false
        } finally {
            set({isCreatingTask: false})
        } 
    },

    editTask: async (data) => {
        //send request to the backend to create 
        set({isEditingTask: true})
        try {
            const res = await Axios.post("/api/task/edit", data)
            successToaster("Task edited Succesfully!", "", "X")
            set({projects: [...get().projects, res.data]})
            set({selectedTask: res.data})
        } catch (e) {
            console.log("Error in editing task", e)
            errorToaster(e)
        } finally {
            set({isEditingTask: false})
        } 
    },

    deleteTask: async (data) => {
        try {
            const res = await Axios.post(`/api/task/delete`, data)
            const newProject = res.data.newProject
            set({tasks: get().tasks.filter(task => task._id != res.data.taskId)})
            useProjectStore.getState().setSelectedProject(newProject)
            successToaster("Task deleted succesfully!", "", "X")
            return true
        } catch (e) {
            console.log("Error in deleting task", e)
            errorToaster(e?.response?.data?.message || e?.message || "Unable to delete task.")
            return false
        } 
    },

    changeStatus: async (data) => {
        const {taskId, status} = data
        const projectBeforeUpdate = useProjectStore.getState().selectedProject
        const taskBeforeUpdate = projectBeforeUpdate?.tasks?.find(task => task._id === taskId)

        if (!taskBeforeUpdate || taskBeforeUpdate.status === status || get().pendingStatusChanges[taskId]) {
            return false
        }

        const previousStatus = taskBeforeUpdate.status
        const isSelectedTask = get().selectedTask?._id === taskId
        set(state => ({
            pendingStatusChanges: {...state.pendingStatusChanges, [taskId]: status}
        }))

        useProjectStore.getState().setSelectedProject({
            ...projectBeforeUpdate,
            tasks: projectBeforeUpdate.tasks.map(task => task._id === taskId ? {...task, status} : task)
        })
        if (isSelectedTask) set(state => ({selectedTask: {...state.selectedTask, status}}))

        try {
            const res = await Axios.post(`/api/task/change-status`, data)
            const pendingStatusChanges = get().pendingStatusChanges
            const returnedProject = res.data.newProject
            const tasks = returnedProject.tasks.map(task => (
                pendingStatusChanges[task._id]
                    ? {...task, status: pendingStatusChanges[task._id]}
                    : task
            ))
            const currentProject = useProjectStore.getState().selectedProject

            if (currentProject?._id === projectBeforeUpdate._id) {
                useProjectStore.getState().setSelectedProject({...returnedProject, tasks})
            }
            if (get().selectedTask?._id === taskId) set({selectedTask: res.data.task})
            successToaster("Task status changed!", "", "X")
            return true
        } catch (e) {
            console.log("Error in changing status of task", e)
            const currentProject = useProjectStore.getState().selectedProject
            if (currentProject?._id === projectBeforeUpdate._id) {
                useProjectStore.getState().setSelectedProject({
                    ...currentProject,
                    tasks: currentProject.tasks.map(task => task._id === taskId ? {...task, status: previousStatus} : task)
                })
            }
            if (get().selectedTask?._id === taskId) {
                set(state => ({selectedTask: {...state.selectedTask, status: previousStatus}}))
            }
            errorToaster(e?.response?.data?.message || e?.message || "Unable to update task status.")
            return false
        } finally {
            set(state => {
                const pendingStatusChanges = {...state.pendingStatusChanges}
                delete pendingStatusChanges[taskId]
                return {pendingStatusChanges}
            })
        }
    },

    changePriority: async (data) => {
        try {
            const res = await Axios.post(`/api/task/change-priority`, data)

            set({selectedTask: res.data.task})
            useProjectStore.getState().setSelectedProject(res.data.newProject)
            
            successToaster("Task priority changed!", "", "X")
            return true
        } catch (e) {
            console.log("Error in changing priority of task", e)
            errorToaster(e?.response?.data?.message || e?.message || "Unable to update task priority.")
            return false
        } 
    },

    changeAssignee: async (data) => {
        try {
            const res = await Axios.post(`/api/task/assignee`, data)
            set({selectedTask: res.data})
        } catch (e) {
            console.log("Error in changing assignee of task", e)
        } 
    },
}),
{
    name: "task-storage",
    partialize: (state) => {
        const persistedState = {...state}
        delete persistedState.pendingStatusChanges
        return persistedState
    }
}
))