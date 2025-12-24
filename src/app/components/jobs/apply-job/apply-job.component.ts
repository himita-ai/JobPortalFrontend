import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ResumeService } from '../../../services/resume.service';
import { JobsService } from '../../../services/job.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-apply-job',
  templateUrl: './apply-job.component.html',
  styleUrls: ['./apply-job.component.scss']
})
export class ApplyJobComponent implements OnInit {

  jobId!: number;
  selectedFile!: File;

  model = {

    skills: '',
    experience: 0,
    location: ''
  };

  constructor(
    private route: ActivatedRoute,
    private resumeService: ResumeService,
    private jobService: JobsService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.jobId = Number(this.route.snapshot.queryParams['jobId']);
  }

  onFileChange(event: any) {
    this.selectedFile = event.target.files[0];
  }

submit() {
  if (!this.selectedFile) {
    this.toastr.error('Please select a resume');
    return;
  }

  this.resumeService.uploadResume(
    this.selectedFile,
    this.model.skills,
    Number(this.model.experience),
    this.model.location
  ).subscribe({
    next: () => {
      this.toastr.success('Applied successfully');
      this.router.navigate(['/jobs']);
    },
    error: err => {
      console.error(err);
      this.toastr.error('Upload failed');
    }
  });
}

}


