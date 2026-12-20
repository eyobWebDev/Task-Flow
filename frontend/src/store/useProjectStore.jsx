import { Axios } from "@/api/axiosInstance";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useAuthStore } from "./useAuthStore";
import { errorToaster, successToaster, warningToaster } from "@/widget/toaster";

const getStoredProject = () => {
  try {
    return JSON.parse(localStorage.getItem("selectedProject")) || null;
  } catch {
    return null;
  }
};

export const useProjectStore = create((set, get) => ({
    projects:  [], //useAuthStore.getState().authUser?.lastActiveWorkspace.projects ||
    selectedProject: getStoredProject(),
    milestones: [],
    invitations: [],
    favouriteProjects: [],
    pendingInvitationsList: [], //useAuthStore.getState().authUser?.invitations.filter(invite => invite.invitedBy.username == authUser.username && invite.status == "pending"),
    isCreatingProject: false,
    isGettingProject: false,
    isAddingMilestone: false,
    isEditingProject: false,
    isInvitingMember: false,
    isAcceptingInvitation: false,
    isRemovingMember: false,
    isArchivingProject: false,

    setSelectedProject: (project) => {
        set({selectedProject: project})
        localStorage.setItem("selectedProject", JSON.stringify(project))
    },

    createProject: async (data) => {
        //send request to the backend to create 
        set({isCreatingProject: true})
        try {
            const res = await Axios.post("/api/project/create", data)
            successToaster("Project created Succesfully!", "", "X")
            set({projects: [...get().projects, res.data]})
            set({selectedProject: res.data})
            localStorage.setItem("selectedProject", JSON.stringify(res.data))
        } catch (e) {
            console.log("Error in creating project", e)
            errorToaster(e)
        } finally {
            set({isCreatingProject: false})
        } 
    },

    editProject: async (data) => {
        //send request to the backend to create 
        set({isEditingProject: true})
        try {
            const res = await Axios.post("/api/project/edit", data)
            const updatedProject = res.data
            set(state => ({
                projects: state.projects.map(project =>
                    project._id === updatedProject._id
                        ? updatedProject
                        : project
                ),
                selectedProject: updatedProject
            }))
            successToaster("Project edited successfully!", "", "X")
        } catch (e) {
            console.log("Error in editing project", e)
            errorToaster(e)
        } finally {
            set({isEditingProject: false})
        } 
    },

    getProjects: async () => {
        //to get all projects the workspace belongs to
        set({isGettingProject: true})
        try {
            const res = await Axios.post(`/api/project/my-projects`, {workspaceId: useAuthStore.getState().authUser.lastActiveWorkspace._id})
            
            set({projects: res.data})
        } catch (e) {
            console.log("Error in getting Workspaces", e)
        } finally {
            set({isGettingProject: false})
        } 
    },

    getWorkspaceProjects: async (workspaceId) => {
        //to get all projects the workspace belongs to
        set({isGettingProject: true})
        console.log("workspacce id", workspaceId);
        
        try {
            const res = await Axios.post(`/api/project/my-projects`, {workspaceId})
            
            set({projects: res.data})
        } catch (e) {
            console.log("Error in getting Workspaces", e)
        } finally {
            set({isGettingProject: false})
        } 
    },

    deleteProject: async (projectId) => {
        try {
            console.log("deleting");
            const res = await Axios.post(`/api/project/delete?projectId=${projectId}`)
            set({projects: get().projects.filter(project => project._id != projectId)})
            successToaster("Project deleted succesfully!", "", "X")
        } catch (e) {
            console.log("Error in deleting project", e)
        } 
    },

    favouriteProject: async (project) => {
       try {
        const exists = get().favouriteProjects.some(p => p._id == project._id)
            if(exists) {
                set({favouriteProjects: get().favouriteProjects.filter(p => p._id != project._id)})
                return warningToaster("This project is removed from your favourite!", "", "X")
            }
            set({favouriteProjects: [...get().favouriteProjects, project]})
            successToaster("This project is your favourite now!", "", "X")
        } catch (e) {
            console.log("Error in favouritinga a project", e)
        }  
    },

    archiveProject: async ({project, status}) => {
        set({isArchivingProject: true})
       try {
            if(project.status == "archive") {
                const res = await Axios.post("/api/project/edit", {projectId: project._id, status: "active"})
                set({projects: get().projects.map(p => {
                    if(p._id == project._id) return {...p, status : "active"}
                    return p
                })})
                return successToaster("Project is UnArchived!", "", "X")
            }
            const res = await Axios.post("/api/project/edit", {projectId: project._id, status})
            set({projects: get().projects.map(p => {
                if(p._id == project._id) return {...p, status : "archive"}
                return p
           })}) 
            successToaster("the Project is Archived!", "", "X")
        } catch (e) {
            console.log("Error in archiving a project", e)
        } finally {
            set({isArchivingProject: false})
        }
    },

    addMilestone: async (data) => {
        set({isAddingMilestone: true})
        try {
            const res = await Axios.post(`/api/project/milestone/add`, data)
            console.log(res);
            
            set({selectedProject: res.data})
            successToaster("Added Milestone succesfully!", "", "X")
        } catch (e) {
            console.log("Error in adding milestone", e)
        } finally {
            set({isAddingMilestone: false})
        }
    },

    removeMilestone: async (data) => {
        try {
            const res = await Axios.post(`/api/project/milestone/remove`, data)
            set({selectedProject: res.data})
            successToaster("Milestone Removed succesfully!", "", "X")
        } catch (e) {
            console.log("Error in adding milestone", e)
        } 
    },
    
    toggleCompleteMilestone: async (data) => {
        try {
            const res = await Axios.post(`/api/project/milestone/toggle-complete`, data)
            set({selectedProject: res.data})
            successToaster("Milestone completed!", "", "X")
        } catch (e) {
            console.log("Error in adding milestone", e)
        } 
    },

    inviteMember: async (data) => {
        set({isInvitingMember: true})
        try {
            const res = await Axios.post(`/api/project/invite`, data)
            console.log(res.data);
            
            if (res.status == 200){
                set({invitations: [...get().invitations, res.data.newInvite]})
                successToaster("Invitation sent!", "", "X")
            } else if (res.status == 404){
                errorToaster("Can't send invite.", res.data.message, "X")
            }
            else {
                errorToaster("Can't send invite.", res.data.message, "X")
            }
        } catch (e) {
            console.log("Error in inviting a member", e)
        } finally {
            set({isInvitingMember: false})
        }
    },

    getAllInvitations: async () => {
        try {
            const res = await Axios.get(`/api/project/get-invitations`)
            set({invitations: res.data})
        } catch (e) {
            console.log("Error in getting invitations", e)
        } 
    },
    
    acceptOrDeclineInvitation: async (data) => {
        set({isAcceptingInvitation: true})
        try {
            const res = await Axios.post(`/api/project/accept-decline`, data)
            if (res.status == 200){
                useProjectStore.getState().setSelectedProject(res.data)
                successToaster(`You succefully joined "${res.data.name}" project!`, "", "X")

            } else {
                errorToaster(res.data.message, "", "X")
            }

        } catch (e) {
            console.log("Error in accepting or declining invitation", e)
        } finally {
            set({isAcceptingInvitation: false})
        }
    },

    removeMember: async (data) => {
        set({isRemovingMember: true})
        try {
            const res = await Axios.post(`/api/project/remove-member`, data)
            useProjectStore.getState().setSelectedProject(res.data)
            successToaster("User succefully Removed!", "", "X")  
        } catch (e) {
            console.log("Error in removing a member", e)
        } finally {
            set({isRemovingMember: false})
        }
    },


}))
