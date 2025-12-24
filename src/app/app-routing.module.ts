import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { SignupComponent } from './components/auth/signup/signup.component';
import { JobListComponent } from './components/jobs/joblist/joblist.component';
import { JobDetailComponent } from './components/jobs/job-detail/job-detail.component';
import { UploadResumeComponent } from './components/resume/upload-resume/upload-resume.component';
import { ApplyJobComponent } from './components/jobs/apply-job/apply-job.component';


const routes: Routes = [
   { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },

  { path: 'jobs', component: JobListComponent },
  { path: 'jobs/:id', component: JobDetailComponent },

  { path: 'applyjobs', component: ApplyJobComponent },

  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
