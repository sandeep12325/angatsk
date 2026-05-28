import { ProjectStatus } from "./project.enum";

export interface Address {
    city: string,
    state: string,
    pincode: number
}
export interface Client {
    clientId: number;
    companyName: string;
    address: Address
}
export interface Employess {
    employeeId: number,
    name: string,
    designation: string,
    skills: string[]
}

export interface Comments {
    commentedBy: string;
    message: string;
    createdAt: string
}
export interface Task {
    taskId: number;
    title: string;
    completed: boolean;
    assignedTo: Employess;
    comments: Comments[]
}
export interface Project {
    id: number,
    projectName: string,
    description: string,
    startDate: string,
    endDate: string,
    status: ProjectStatus,
    client: Client;
    teamMembers: Employess[];
    tasks: Task[]

}