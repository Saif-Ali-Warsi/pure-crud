import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class UserForm implements OnInit {
  users: any[] = [];

  isEditMode = false;
  selectedUserId: number | null = null;

  userForm = new FormGroup({
    id: new FormControl(''),
    name: new FormControl(''),
    role: new FormControl(''),
    status: new FormControl(''),
    joined: new FormControl(''),
  });

  ngOnInit(): void {}

  onSubmit() {
    if (this.isEditMode) {

      this.users = this.users.map((user) => {
        
      
        if (user.id === this.selectedUserId) {
          return this.userForm.value;
          
        } else {
          return user;
        }

            
      }
    
    );

      this.isEditMode = false;
      this.userForm.reset();
      this.selectedUserId = null;

    } else {
      this.users.push({
        id:  Date.now(),
        name: this.userForm.value.name,
        role: this.userForm.value.role,
        status: this.userForm.value.status,
        joined: this.userForm.value.joined,
      });

      this.isEditMode = false;
      this.userForm.reset();
      this.selectedUserId = null;
    }
  }

  onEdit(user: any) {
    this.isEditMode = true;
    this.selectedUserId = user.id;

    this.userForm.patchValue({
      id: user.id,
      name: user.name,
      role: user.role,
      status: user.status,
      joined: user.joined,
    });
  }

  onDelete(index: number) {
    this.users.splice(index, 1);
  }
}
