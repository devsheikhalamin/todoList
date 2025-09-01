
export interface ITodo {
    id: number;
    title: string;
    Status: "Done" | "Doing";
}


export type TodoStateType = ITodo[];