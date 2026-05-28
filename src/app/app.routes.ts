import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { TableComponent } from './pagination/table/table.component';
import { SubUnsubComponent } from './sub-unsub/sub-unsub.component';
import { SignalComponent } from './signal/signal.component';
import { ObjectComponent } from './object/object.component';
import { MailerComponent } from './mailer/mailer.component';
import { FilterComponent } from './filter/filter.component';
import { HtmlComponent } from './html/html.component';
import { EmployeeComponent } from './employee/employee.component';
import { StudentComponent } from './student/student.component';
import { ProjectComponent } from './project/project.component';

export const routes: Routes = [
    { path: 'pagination', component: TableComponent },
    { path: 'sub', component: SubUnsubComponent },
    { path: 'Signal', component: SignalComponent },
    { path: 'object', component: ObjectComponent },
    { path: 'mailer', component: MailerComponent },
    { path: 'filter', component: FilterComponent },
    { path: 'html', component: HtmlComponent },
    { path: 'model', component: EmployeeComponent },
    { path: 'student', component: StudentComponent },
    { path: 'project', component: ProjectComponent },
    { path: 'reg', loadChildren: () => import('./user-reg/user-reg.module').then(m => m.UserRegModule) },
    { path: 'hotel', loadChildren:()=> import('./quotation/quotation.module').then(m => m.QuotationModule)}
];
