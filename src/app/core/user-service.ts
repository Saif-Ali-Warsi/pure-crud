import { Injectable } from '@angular/core';
import { User } from '../models/user.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private userSubject = new BehaviorSubject<User[]>([]);

  user$ = this.userSubject.asObservable();

  getUsers() {
    return this.user$;
  }

  addUser(user: User) {
    const users = this.userSubject.getValue();

    this.userSubject.next([...users, user]);
  }

  updateUser(user: User) {
    const updatedUsers = this.userSubject.getValue();

    const result = updatedUsers.map((existingUser) => {
      if (existingUser.id === user.id) {
        return user;
      } else {
        return existingUser;
      }
    });

    this.userSubject.next(result);
  }

  deleteuser(id: number) {
    const users = this.userSubject.getValue();

    const result = users.filter((user: User) => {
        return user.id !== id;
    });

    this.userSubject.next(result);
  }
}
