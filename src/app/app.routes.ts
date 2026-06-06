import { Routes } from '@angular/router';
import { UserList } from './Pages/user-list/user-list';
import { UserForm } from './Pages/user-form/user-form';

export const routes: Routes = [

    {
        path:'',
        redirectTo:'user-lisr',
        pathMatch:'full'
    },
    {
        path:'user-list',
        component:UserList
    },
    {
        path:'user-form',
        component:UserForm
    }
];
