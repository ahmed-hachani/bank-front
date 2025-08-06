import { Routes } from '@angular/router';

// Pages
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { ContactComponent } from './pages/contact/contact.component';
import { BlogComponent } from './pages/blog/blog.component';
import { Simulation1Component } from './simulation1/simulation1.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UsersComponent } from './users/users.component';
import { ReportsComponent } from './reports/reports.component';
import { SettingsComponent } from './settings/settings.component';
import { OcrUploadComponent } from './ocr-upload/ocr-upload.component';
import { DashboardLayoutComponent } from './pages/dashboard-layout/dashboard-layout.component';
import { CreditRequestListComponent } from './credit-request-list/credit-request-list.component';
import { CreditRequestDetailComponent } from './credit-request-detail/credit-request-detail.component';
import { InterestRateComponent } from './parametrage/interest-rate/interest-rate.component';
import { CreditRequestListAllComponent } from './credit-request-list-all/credit-request-list-all.component';
import { CreditRequestDetailReviewComponent } from './credit-request-detail-review/credit-request-detail-review.component';
import { ScoringParameterAdminComponent } from './parametrage/scoring-parameter-admin/scoring-parameter-admin.component';
import { UsersListComponent } from './users-list/users-list.component';
import { UserDetailsComponent } from './user-details/user-details.component';


// Dashboard

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'services', component: ServicesComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'login', component: LoginComponent },
  { path: 'simulation1', component: Simulation1Component },
  {
    path: 'client',
    component: DashboardLayoutComponent,
    children: [
      { path: 'users', component: UsersComponent },
      { path: 'reports', component: ReportsComponent },
      { path: 'settings', component: SettingsComponent },
      { path: 'ocr-upload', component: OcrUploadComponent },
      { path: 'credit-requests', component: CreditRequestListComponent },
      { path: 'credit-request/:id', component: CreditRequestDetailComponent }
    ]
  },
  {
    path: 'admin',
    component: DashboardLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'interest-rate', component: InterestRateComponent },
      { path: 'scoring-parameters', component: ScoringParameterAdminComponent },
      { path: 'credit-requests', component: CreditRequestListAllComponent },
      { path: 'credit-request/:id', component: CreditRequestDetailReviewComponent },
      { path: 'users', component: UsersListComponent },
      { path: 'users/:id', component: UserDetailsComponent }
    ]
  },
  { path: '**', redirectTo: 'home' }
];