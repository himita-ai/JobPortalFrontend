import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';



@Injectable({ providedIn: 'root' })
export class ResumeService {

  private baseUrl = 'https://localhost:7107/api/resume';

  constructor(private http: HttpClient) {}

  hasResume(userId: number) {
  return this.http.get<any>(
    `${this.baseUrl}/has-resume/${userId}`
  );
}

uploadResume(

  file: File,
  skills: string,
  experience: number,
  location: string
) {
  const formData = new FormData();
  formData.append('UserId', '5002'); 
  formData.append('Resume', file);
  formData.append('Skills', skills);
  formData.append('Experience', experience.toString());
  formData.append('Location', location);

  return this.http.post(`${this.baseUrl}/upload`, formData);
}


}
