import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { HttpClient } from '@angular/common/http';
import { ChartDataset, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  chartLabels: string[] = [];

  chartData: { labels: string[]; datasets: ChartDataset<'bar'>[] } = {
    labels: [],
    datasets: [
      {
        label: 'Number of Requests', // More specific label for dataset
        data: [] as number[],
        backgroundColor: 'rgba(75, 192, 192, 0.7)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
        borderRadius: 5,
      }
    ]
  };

  chartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: '#333',
          font: {
            size: 14
          }
        }
      },
      title: {
        display: true,
        text: 'Monthly Credit Request Trends',
        font: {
          size: 18,
          weight: 'bold' as 'bold'
        },
        color: '#333'
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.7)',
        bodyColor: '#fff',
        titleColor: '#fff',
        padding: 10,
        cornerRadius: 5
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: '#555'
        },
        title: { // X-axis title/tooltip
          display: true,
          text: 'Month of the Year',
          color: '#333',
          font: {
            size: 14,
            weight: 'bold' as 'bold'
          }
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: '#eee'
        },
        ticks: {
          color: '#555'
        },
        title: { // Y-axis title/tooltip
          display: true,
          text: 'Number of Credit Requests',
          color: '#333',
          font: {
            size: 14,
            weight: 'bold' as 'bold'
          }
        }
      }
    }
  };

  approvalStatusLabels: string[] = [];
  approvalStatusData: { labels: string[]; datasets: ChartDataset<'pie'>[] } = {
    labels: [],
    datasets: [
      {
        label: 'Approval Status', // More specific label
        data: [],
        backgroundColor: ['#4CAF50', '#FFC107', '#F44336'],
        borderColor: '#ffffff',
        borderWidth: 2
      }
    ]
  };

  approvalStatusOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#333',
          font: {
            size: 14
          }
        }
      },
      title: {
        display: true,
        text: 'Approval Status Distribution',
        font: {
          size: 18,
          weight: 'bold' as 'bold'
        },
        color: '#333'
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.7)',
        bodyColor: '#fff',
        titleColor: '#fff',
        padding: 10,
        cornerRadius: 5
      }
    }
  };

  finalDecisionLabels: string[] = [];
  finalDecisionData: { labels: string[]; datasets: ChartDataset<'doughnut'>[] } = {
    labels: [],
    datasets: [
      {
        label: 'Final Decision', // More specific label
        data: [],
        backgroundColor: ['#2196F3', '#4CAF50', '#F44336'],
        borderColor: '#ffffff',
        borderWidth: 2
      }
    ]
  };

  finalDecisionOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#333',
          font: {
            size: 14
          }
        }
      },
      title: {
        display: true,
        text: 'Final Decision Outcome',
        font: {
          size: 18,
          weight: 'bold' as 'bold'
        },
        color: '#333'
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.7)',
        bodyColor: '#fff',
        titleColor: '#fff',
        padding: 10,
        cornerRadius: 5
      }
    }
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchChartData();
    this.fetchApprovalStatusData();
    this.fetchFinalDecisionData();
  }

  private fetchChartData(): void {
    this.http
      .get<{ [month: string]: number }>('http://localhost:8886/bank/api/charts/stats/requests-per-month')
      .subscribe(data => {
        this.chartLabels = Object.keys(data);
        this.chartData.labels = this.chartLabels;
        this.chartData.datasets[0].data = Object.values(data);
      });
  }

  private fetchApprovalStatusData(): void {
    this.http
      .get<{ [status: string]: number }>('http://localhost:8886/bank/api/charts/stats/approval-status')
      .subscribe(data => {
        this.approvalStatusLabels = Object.keys(data);
        this.approvalStatusData.labels = this.approvalStatusLabels;
        this.approvalStatusData.datasets[0].data = Object.values(data);
      });
  }

  private fetchFinalDecisionData(): void {
    this.http
      .get<{ [decision: string]: number }>('http://localhost:8886/bank/api/charts/stats/final-decision')
      .subscribe(data => {
        this.finalDecisionLabels = Object.keys(data);
        this.finalDecisionData.labels = this.finalDecisionLabels;
        this.finalDecisionData.datasets[0].data = Object.values(data);
      });
  }
}