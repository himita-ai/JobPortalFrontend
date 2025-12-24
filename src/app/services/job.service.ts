import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Job {
  jobId: number;
  jobTitle: string;
  location: string;
  salary: string;
  jobType: string;
  isApplied?: boolean;  
}
@Injectable({
  providedIn: 'root'
})


export class JobsService {

  private baseUrl = 'https://localhost:7107/api/jobs'; // Replace with your API URL

  constructor(private http: HttpClient) { }

  getJobs(): Observable<Job[]> {
    // return this.http.get<Job[]>(this.baseUrl);
    
    return this.http.get<Job[]>(`${this.baseUrl}/GetJobs`, );
  }
    
applyJob(jobId: number, jobSeekerId: number) {
  return this.http.post(
    `${this.baseUrl}/apply?jobId=${jobId}&jobSeekerId=${jobSeekerId}`,
    {}
  );
}


}