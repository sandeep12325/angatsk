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
import { UserformComponent } from './userform/userform.component';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent, canActivate: [loginGuard] },
    { path: 'change-password', component: ChangePasswordComponent, canActivate: [changePasswordGuard] },
    { path: 'dashboard', component: DashboardComponent, },
    { path: 'pagination', component: TableComponent, },
    { path: 'sub', component: SubUnsubComponent, },
    { path: 'Signal', component: SignalComponent, },
    { path: 'object', component: ObjectComponent, },
    { path: 'mailer', component: MailerComponent, },
    { path: 'filter', component: FilterComponent, },
    { path: 'html', component: HtmlComponent, },
    { path: 'model', component: EmployeeComponent, },
    { path: 'student', component: StudentComponent, },
    { path: 'project', component: ProjectComponent, },
    { path: 'nested-form', component: CheckoutComponent, },
    { path: 'reg', loadChildren: () => import('./user-reg/user-reg.module').then(m => m.UserRegModule), },
    { path: 'hotel', loadChildren: () => import('./quotation/quotation.module').then(m => m.QuotationModule), },
    { path: 'complate', loadChildren: () => import('./coposite/coposite.module').then(m => m.CopositeModule), },
    { path: 'ecommerce', loadChildren: () => import('./ecommerce/ecommerce.module').then(m => m.EcommerceModule) },
    { path: 'userform', component: UserformComponent, }
];
