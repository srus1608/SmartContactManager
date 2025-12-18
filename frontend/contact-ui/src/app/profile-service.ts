import { HttpClient } from '@angular/common/http';
import { Injectable,inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  // backend_url='http://localhost:9090/api';
  backend_url='http://ec2-98-94-13-239.compute-1.amazonaws.com:8080/api'
  http=inject(HttpClient);
 
public save(profile:any):Observable<any>{
  return this.http.post(this.backend_url+'/createProfile',profile );
}
public get(id:number):Observable<any>{
  return this.http.get(this.backend_url+"/profile/"+id);
}
}