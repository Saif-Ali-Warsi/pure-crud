import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { User } from '../../models/user.model';
import { UserService } from '../../core/user-service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class UserForm implements OnInit {
  allUsers: User[] = [];
  users: User[] = [];
  isEditMode = false;
  selectedUserId: number | null = null;

  constructor(private userService: UserService) {}

  searchControl = new FormControl('', { nonNullable: true });

  userForm = new FormGroup({
    name: new FormControl('', { nonNullable: true }),
    role: new FormControl('', { nonNullable: true }),
    status: new FormControl('', { nonNullable: true }),
    joined: new FormControl('', { nonNullable: true }),
  });

  ngOnInit(): void {
    this.userService.user$.subscribe((users) => {
      this.users = users;
      this.allUsers = users;
    });

    this.searchControl.valueChanges
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe((searchTerm) => {
        if (searchTerm) {
          this.users = this.allUsers.filter((user) =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase()),
          );
        } else {
          this.users = this.allUsers;
        }
      });
  }

  onSubmit() {
    if (this.isEditMode) {
      const updatedUser: User = {
        id: this.selectedUserId!,
        name: this.userForm.controls.name.value,
        role: this.userForm.controls.role.value,
        status: this.userForm.controls.status.value,
        joined: this.userForm.controls.joined.value,
      };

      this.userService.updateUser(updatedUser);

      this.resetFormState();
    } else {
      const user: User = {
        id: Date.now(),
        name: this.userForm.controls.name.value,
        role: this.userForm.controls.role.value,
        status: this.userForm.controls.status.value,
        joined: this.userForm.controls.joined.value,
      };

      this.userService.addUser(user);

      this.resetFormState();
    }
  }

  resetFormState() {
    this.isEditMode = false;
    this.userForm.reset();
    this.selectedUserId = null;
  }

  onEdit(user: User) {
    this.isEditMode = true;
    this.selectedUserId = user.id;

    this.userForm.patchValue({
      name: user.name,
      role: user.role,
      status: user.status,
      joined: user.joined,
    });
  }

  onDelete(id: number) {
    this.userService.deleteuser(id);
  }
}
