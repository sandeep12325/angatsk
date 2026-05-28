import { ProjectStatus } from "../models/project.enum";
import { Project } from "../models/project.model";

export const PROJECT_DATA: Project[] = [

    {

        id: 1,

        projectName: 'Banking App',

        description: 'Online banking portal',

        startDate: '2025-01-10',

        endDate: '2025-12-31',

        status: ProjectStatus.InProgress,

        client: {

            clientId: 101,

            companyName: 'HDFC',

            address: {
                city: 'Mumbai',
                state: 'Maharashtra',
                pincode: 400001
            }

        },

        teamMembers: [

            {
                employeeId: 1,
                name: 'Rahul',
                designation: 'Angular Developer',
                skills: [
                    'Angular',
                    'RxJS'
                ]
            }

        ],

        tasks: [

            {   
                taskId: 1001,

                title: 'Login Module',

                completed: false,

                assignedTo: {
                    employeeId: 1,
                    name: 'Rahul',
                    designation: 'Angular Developer',
                    skills: ['Angular']
                },

                comments: [
                    
                    {
                        commentedBy: 'Manager',
                        message: 'Complete by Friday',
                        createdAt: new Date().toISOString()
                    }

                ]

            }

        ]

    }

];