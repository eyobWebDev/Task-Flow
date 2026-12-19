
import { Axios } from "@/api/axiosInstance";
import { create } from "zustand";
import { errorToaster, successToaster } from "@/widget/toaster";

const getStoredWorkspace = () => {
    try {
        const stored = localStorage.getItem("selectedWorkspace");
        return stored ? JSON.parse(stored) : null;
    } catch {
        return null;
    }
};

export const useWorkspaceStore = create((set, get) => ({
    myWorkspaces: [],
    selectedWorkspace: getStoredWorkspace(),
    currentBadge: "Grid",
    isCreatingWorkspace: false,
    isGettingWorkspaces: false,

    setSelectedWorkspace: (workspace) => {
        localStorage.setItem(
            "selectedWorkspace",
            JSON.stringify(workspace)
        );

        set({ selectedWorkspace: workspace });
    },

    getWorkspaces: async () => {
        set({ isGettingWorkspaces: true });

        try {
            const res = await Axios.get("/api/workspace/my-workspace");
            const workspaces = res.data.workspace || [];

            set({ myWorkspaces: workspaces });

            const current = get().selectedWorkspace;

            const updatedSelection = workspaces.find(
                workspace => workspace._id === current?._id
            ) || workspaces[0] || null;

            get().setSelectedWorkspace(updatedSelection);

        } catch (e) {
            console.log("Error in getting Workspaces", e);
        } finally {
            set({ isGettingWorkspaces: false });
        }
    },

    setCurrentBadge: (data) => {
        set({ currentBadge: data });
    },

    createWorkspace: async (data) => {
        set({ isCreatingWorkspace: true });

        try {
            const res = await Axios.post("/api/workspace/create", data);

            if (res.status === 201) {
                successToaster("Workspace created Successfully!", "", "X");

                const workspace = res.data;

                set({
                    myWorkspaces: [...get().myWorkspaces, workspace],
                });

                get().setSelectedWorkspace(workspace);

                return true;
            }

            errorToaster(res.data.message, "", "X");
            return false;

        } catch (e) {
            console.log("Error in creating Workspace", e);
            errorToaster(e);
            return false;

        } finally {
            set({ isCreatingWorkspace: false });
        }
    },
}));
