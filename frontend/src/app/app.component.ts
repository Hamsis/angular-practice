import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1>Welcome to VPlus Practice App</h1>
      <p>Angular {{ angularVersion }} with Express API</p>
      
      <section class="api-section">
        <h2>API Status</h2>
        <button (click)="checkHealth()">Check API Health</button>
        <div class="status" *ngIf="apiStatus">
          <p [class]="'status-' + (apiStatus.status === 'healthy' ? 'ok' : 'error')">
            {{ apiStatus.message }}
          </p>
        </div>
      </section>

      <section class="info-section">
        <h2>Configuration</h2>
        <p>API URL: {{ apiUrl }}</p>
        <p>Environment: {{ environment.production ? 'Production' : 'Development' }}</p>
      </section>
    </div>
  `,
  styles: [`
    .container {
      max-width: 800px;
      margin: 2rem auto;
      padding: 2rem;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    h1 {
      color: #1976d2;
      margin-bottom: 0.5rem;
    }

    p {
      color: #666;
      margin-bottom: 1rem;
    }

    section {
      margin-top: 2rem;
      padding-top: 2rem;
      border-top: 1px solid #eee;
    }

    h2 {
      color: #333;
      margin-bottom: 1rem;
    }

    button {
      background-color: #1976d2;
      color: white;
      border: none;
      padding: 0.5rem 1.5rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      transition: background-color 0.3s;
    }

    button:hover {
      background-color: #1565c0;
    }

    .status {
      margin-top: 1rem;
      padding: 1rem;
      border-radius: 4px;
    }

    .status-ok {
      background-color: #e8f5e9;
      color: #2e7d32;
    }

    .status-error {
      background-color: #ffebee;
      color: #c62828;
    }

    .info-section p {
      font-family: monospace;
      background-color: #f5f5f5;
      padding: 0.5rem;
      border-radius: 4px;
    }
  `]
})
export class AppComponent implements OnInit {
  angularVersion = '17.3.12';
  apiUrl: string = '';
  apiStatus: { status: string; message: string } | null = null;
  environment = environment;

  ngOnInit() {
    this.apiUrl = environment.apiUrl;
  }

  checkHealth() {
    fetch(`${environment.apiUrl}/health`)
      .then(response => response.json())
      .then(data => {
        this.apiStatus = {
          status: 'healthy',
          message: `✓ API is healthy - ${data.status}`
        };
      })
      .catch(() => {
        this.apiStatus = {
          status: 'error',
          message: '✗ Failed to connect to API'
        };
      });
  }
}
