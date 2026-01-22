import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2>İstifadəçilər Siyahısı</h2>
      <div class="stats">
        <div class="stat-card">
          <h3>{{users.length}}</h3>
          <p>Cəmi İstifadəçi</p>
        </div>
        <div class="stat-card">
          <h3>{{getAdminCount()}}</h3>
          <p>Admin</p>
        </div>
        <div class="stat-card">
          <h3>{{getActiveCount()}}</h3>
          <p>Aktiv</p>
        </div>
      </div>
      <table class="user-table">
        <thead>
          <tr>
            <th>Ad</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let user of users">
            <td>
              <div class="user-info">
                <div class="avatar">{{user.name.charAt(0)}}</div>
                <span>{{user.name}}</span>
              </div>
            </td>
            <td>{{user.email}}</td>
            <td><span class="badge" [class]="'badge-' + user.role.toLowerCase()">{{user.role}}</span></td>
            <td><span class="status" [class.active]="user.active">{{user.active ? 'Aktiv' : 'Passiv'}}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
      background-color: #fff5e6;
      min-height: 100vh;
    }
    h2 {
      color: #2c3e50;
      margin-bottom: 20px;
      font-size: 28px;
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }
    .stat-card {
      background: white;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      text-align: center;
    }
    .stat-card h3 {
      color: #e67e22;
      font-size: 32px;
      margin: 0 0 10px 0;
    }
    .stat-card p {
      color: #7f8c8d;
      margin: 0;
    }
    .user-table {
      width: 100%;
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    .user-table th {
      background: #e67e22;
      color: white;
      padding: 15px;
      text-align: left;
      font-weight: 600;
    }
    .user-table td {
      padding: 15px;
      border-bottom: 1px solid #eee;
    }
    .user-info {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #3498db;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
    }
    .badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
    }
    .badge-admin {
      background: #e74c3c;
      color: white;
    }
    .badge-moderator {
      background: #f39c12;
      color: white;
    }
    .badge-istifadəçi {
      background: #3498db;
      color: white;
    }
    .status {
      padding: 4px 12px;
      border-radius: 12px;
      background: #95a5a6;
      color: white;
      font-size: 12px;
    }
    .status.active {
      background: #27ae60;
    }
  `]
})
export class UserList {
  users = [
    { name: 'Əli Məmmədov', email: 'ali@example.com', role: 'Admin', active: true },
    { name: 'Leyla Həsənova', email: 'leyla@example.com', role: 'İstifadəçi', active: true },
    { name: 'Rəşad Quliyev', email: 'rashad@example.com', role: 'Moderator', active: true },
    { name: 'Nigar Əliyeva', email: 'nigar@example.com', role: 'İstifadəçi', active: false },
    { name: 'Cavid Həsənov', email: 'javid@example.com', role: 'Admin', active: true }
  ];

  getAdminCount(): number {
    return this.users.filter(u => u.role === 'Admin').length;
  }

  getActiveCount(): number {
    return this.users.filter(u => u.active).length;
  }
}