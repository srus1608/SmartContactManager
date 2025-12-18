import { Component, inject } from '@angular/core';
import { ProfileService } from '../profile-service';

@Component({
  selector: 'app-create',
  standalone: false,
  templateUrl: './create.html',
  styleUrl: './create.css',
})
export class Create {

  service = inject(ProfileService);

  profile: any = {
    contactList: [],
    dob: null,
    name: '',
    password: '',
    phone: '',
    userId: null
  };

  message: any = undefined;

  handleCreate() {
    this.service.save(this.profile).subscribe({
      next: () => {
        this.message = 'Profile created successfully';
        this.profile = {
          contactList: [],
          dob: null,
          name: '',
          password: '',
          phone: '',
          userId: null
        }; // reset form
      },
      error: (err) => {
        this.message = err;
      }
    });
  }

}
