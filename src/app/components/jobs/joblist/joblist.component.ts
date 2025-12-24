// import { Component, OnInit } from '@angular/core';
// import { JobsService } from '../../../services/job.service';
// import { Job } from '../../../services/job.service';
// import { ToastrService } from 'ngx-toastr';
// import { AuthService } from '../../../services/auth.service';
// import { ResumeService } from '../../../services/resume.service';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-joblist',
//   templateUrl: './joblist.component.html',
//   styleUrls: ['./joblist.component.scss']
// })
// export class JobListComponent implements OnInit {

//   jobs: Job[] = [];
//   loading = true;

//   constructor(
//     private jobsService: JobsService,
//     private resumeService: ResumeService,
//     private router: Router,
//     private toastr: ToastrService
//   ) {}

//   ngOnInit(): void {
//     this.jobsService.getJobs().subscribe({
//       next: data => {
//         this.jobs = data;
//         this.loading = false;
//       },
//       error: () => this.loading = false
//     });
//   }

//   onApply(jobId: number) {
//     const jobSeekerId = Number(localStorage.getItem('jobSeekerId'));

//     this.resumeService.hasResume(jobSeekerId).subscribe({
//       next: res => {
//         if (!res.hasResume) {
//           // Resume missing → upload page
//           this.router.navigate(['/applyjobs'], {
//             queryParams: { jobId }
//           });
//         } else {
//           // Resume exists → apply directly
//           this.applyDirectly(jobId, jobSeekerId);
//         }
//       }
//     });
//   }

//   applyDirectly(jobId: number, jobSeekerId: number) {
//     this.jobsService.applyJob(jobId, jobSeekerId).subscribe({
//       next: () => {
//         this.toastr.success('Applied successfully');
//       },
//       error: err => {
//         this.toastr.error(err.error || 'Already applied');
//       }
//     });
//   }
// }
import { Component, OnInit } from '@angular/core';
import { JobsService, Job } from '../../../services/job.service';
import { ToastrService } from 'ngx-toastr';
import { ResumeService } from '../../../services/resume.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-joblist',
  templateUrl: './joblist.component.html',
  styleUrls: ['./joblist.component.scss']
})
export class JobListComponent implements OnInit {

  jobs: Job[] = [];
  filteredJobs: Job[] = [];
  loading = true;
  searchTerm: string = '';

  constructor(
    private jobsService: JobsService,
    private resumeService: ResumeService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.fetchJobs();
  }

  fetchJobs(): void {
    this.loading = true;
    this.jobsService.getJobs().subscribe({
      next: data => {
        this.jobs = data;
        this.filteredJobs = data;
        this.loading = false;
      },
      error: err => {
        this.toastr.error('Failed to load jobs');
        this.loading = false;
      }
    });
  }


onApply(jobId: number) 
{ const jobSeekerId = Number(localStorage.getItem('jobSeekerId')); 
  this.resumeService.hasResume(jobSeekerId).subscribe({
    next: res => { if (!res.hasResume) { 
      // Resume missing → upload page 
      this.router.navigate(['/applyjobs'], {
         queryParams: { jobId } }); } 
         else { 
          // Resume exists → apply directly 
          this.applyDirectly(jobId, jobSeekerId); } } }); }

  private applyDirectly(jobId: number, jobSeekerId: number): void {
    this.jobsService.applyJob(jobId, jobSeekerId).subscribe({
      next: () => this.toastr.success('Applied successfully'),
      error: err => this.toastr.error(err.error || 'Already applied')
    });
  }

  // Search functionality
  onSearch(): void {
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredJobs = term
      ? this.jobs.filter(job =>
          job.jobTitle.toLowerCase().includes(term) ||
          job.location.toLowerCase().includes(term) ||
          job.jobType.toLowerCase().includes(term)
        )
      : [...this.jobs];
  }

  // Navigate to login/signup
  onLogin(): void {
    this.router.navigate(['/login']);
  }

  onSignup(): void {
    this.router.navigate(['/signup']);
  }
}
