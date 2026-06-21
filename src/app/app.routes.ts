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
import { LoginComponent } from './login/login.component';
import { CheckoutComponent } from './nested-level/checkout/checkout.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { authGuard, changePasswordGuard, loginGuard } from './service/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent, canActivate: [loginGuard] },
    { path: 'change-password', component: ChangePasswordComponent, canActivate: [changePasswordGuard] },
    { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
    { path: 'pagination', component: TableComponent, canActivate: [authGuard] },
    { path: 'sub', component: SubUnsubComponent, canActivate: [authGuard] },
    { path: 'Signal', component: SignalComponent, canActivate: [authGuard] },
    { path: 'object', component: ObjectComponent, canActivate: [authGuard] },
    { path: 'mailer', component: MailerComponent, canActivate: [authGuard] },
    { path: 'filter', component: FilterComponent, canActivate: [authGuard] },
    { path: 'html', component: HtmlComponent, canActivate: [authGuard] },
    { path: 'model', component: EmployeeComponent, canActivate: [authGuard] },
    { path: 'student', component: StudentComponent, canActivate: [authGuard] },
    { path: 'project', component: ProjectComponent, canActivate: [authGuard] },
    { path: 'nested-form', component: CheckoutComponent, canActivate: [authGuard] },
    { path: 'reg', loadChildren: () => import('./user-reg/user-reg.module').then(m => m.UserRegModule), canActivate: [authGuard] },
    { path: 'hotel', loadChildren: () => import('./quotation/quotation.module').then(m => m.QuotationModule), canActivate: [authGuard] },
    { path: 'complate', loadChildren: () => import('./coposite/coposite.module').then(m => m.CopositeModule), canActivate: [authGuard] }
];
