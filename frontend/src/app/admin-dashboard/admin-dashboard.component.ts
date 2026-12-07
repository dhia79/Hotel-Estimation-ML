import { Component, OnInit, ViewChild } from '@angular/core';
import { DashboardService } from '../services/dashboard.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ChartData, ChartOptions } from 'chart.js';
import { CalendarOptions, EventInput } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { FullCalendarComponent } from '@fullcalendar/angular';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
})
export class AdminDashboardComponent implements OnInit {
  // Date actuelle pour l'affichage "Last updated"
  now: Date = new Date();

  // Amélioration des statistiques avec états de chargement
  stats: {
    [key in
      | 'totalRooms'
      | 'availableRooms'
      | 'totalReservations'
      | 'activeReservations'
      | 'totalCustomers'
      | 'currentRevenue'
      | 'occupancyRate']: {
      value: number;
      loading: boolean;
      currency?: string;
      unit?: string;
      label?: string; // Ajout de la propriété label pour chaque statistique
    };
  } = {
    totalRooms: { value: 0, loading: true, label: 'Total Rooms' },
    availableRooms: { value: 0, loading: true, label: 'Available Rooms' },
    totalReservations: { value: 0, loading: true, label: 'Total Reservations' },
    activeReservations: {
      value: 0,
      loading: true,
      label: 'Active Reservations',
    },
    totalCustomers: { value: 0, loading: true, label: 'Total Customers' },
    currentRevenue: {
      value: 0,
      loading: true,
      currency: '€',
      label: 'Current Revenue',
    },
    occupancyRate: {
      value: 0,
      loading: true,
      unit: '%',
      label: 'Occupancy Rate',
    },
  };

  // Méthode pour obtenir les cartes de statistiques
  getStatCards() {
    return Object.keys(this.stats).map((key) => ({
      key,
      ...this.stats[key as keyof typeof this.stats], // Cast de key pour TypeScript
    }));
  }

  // Méthode pour obtenir l'icône associée à chaque statistique
  getStatIcon(statKey: string): string {
    switch (statKey) {
      case 'totalRooms':
        return 'fa fa-bed'; // Exemple d'icône pour les chambres
      case 'availableRooms':
        return 'fa fa-door-open'; // Icône pour les chambres disponibles
      case 'totalReservations':
        return 'fa fa-calendar-check'; // Icône pour les réservations
      case 'activeReservations':
        return 'fa fa-calendar-alt'; // Icône pour les réservations actives
      case 'totalCustomers':
        return 'fa fa-users'; // Icône pour les clients
      case 'currentRevenue':
        return 'fa fa-dollar-sign'; // Icône pour les revenus
      case 'occupancyRate':
        return 'fa fa-chart-line'; // Icône pour le taux d'occupation
      default:
        return 'fa fa-question-circle'; // Icône par défaut
    }
  }

  // Configurations de graphiques
  charts = {
    bar: {
      data: {} as ChartData<'bar'>,
      options: {
        responsive: true,
        plugins: {
          legend: { display: true, position: 'top' },
          tooltip: { enabled: true },
        },
        scales: {
          y: { beginAtZero: true },
        },
      } as ChartOptions,
    },
    pie: {
      data: {} as ChartData<'pie'>,
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top' },
          tooltip: {
            callbacks: {
              label: (context) =>
                `${context.label}: ${context.raw}${this.stats.currentRevenue.currency}`,
            },
          },
        },
      } as ChartOptions,
    },
  };

  // Options de calendrier
  events: EventInput[] = [];
  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, interactionPlugin],
    initialView: 'dayGridMonth',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,dayGridWeek',
    },
    eventClick: this.handleEventClick.bind(this),
    events: this.events, // Initialement, les événements seront vides
  };

  @ViewChild(FullCalendarComponent) calendarComponent?: FullCalendarComponent;

  constructor(
    private dashboardService: DashboardService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadInitialData();
  }

  private loadInitialData(): void {
    const token = localStorage.getItem('token');
    if (!token) {
      console.log('Authentication required. Please login again.');
      return;
    }

    this.loadDashboardStatistics();
    this.loadReservations(token); // Charge les réservations à partir de l'API
  }

  private loadDashboardStatistics(): void {
    this.dashboardService.getDashboardStatistics().subscribe({
      next: (data) => this.handleStatsResponse(data),
      error: (err) => {
        console.error('Failed to load statistics:', err);
        this.setStatsToDefault();
      },
    });
  }

  private handleStatsResponse(data: any): void {
    // Mise à jour des statistiques
    this.stats.totalRooms.value = this.safeNumber(data.totalRooms);
    this.stats.availableRooms.value = this.safeNumber(data.availableRooms);
    this.stats.totalReservations.value = this.safeNumber(
      data.totalReservations
    );
    this.stats.activeReservations.value = this.safeNumber(
      data.activeReservations
    );
    this.stats.totalCustomers.value = this.safeNumber(data.totalCustomers);
    this.stats.currentRevenue.value = this.safeNumber(data.currentRevenue);
    this.stats.occupancyRate.value = this.safeNumber(data.occupancyRate);

    // Mise à jour des états de chargement
    Object.keys(this.stats).forEach((key) => {
      const statKey = key as keyof typeof this.stats;
      this.stats[statKey].loading = false;
    });

    // Mise à jour des graphiques
    this.updateCharts();
  }

  private safeNumber(value: any): number {
    const num = Number(value);
    return isNaN(num) ? 0 : num;
  }

  private setStatsToDefault(): void {
    Object.keys(this.stats).forEach((key) => {
      const statKey = key as keyof typeof this.stats;
      this.stats[statKey].value = 0;
      this.stats[statKey].loading = false;
    });
  }

  private updateCharts(): void {
    // Mise à jour des graphiques
    this.charts.bar.data = {
      labels: ['Total Rooms', 'Occupied', 'Available'],
      datasets: [
        {
          label: 'Room Status',
          data: [
            this.stats.totalRooms.value,
            this.stats.totalRooms.value - this.stats.availableRooms.value,
            this.stats.availableRooms.value,
          ],
          backgroundColor: [
            'rgba(54, 162, 235, 0.7)',
            'rgba(255, 99, 132, 0.7)',
            'rgba(75, 192, 192, 0.7)',
          ],
          borderColor: [
            'rgba(54, 162, 235, 1)',
            'rgba(255, 99, 132, 1)',
            'rgba(75, 192, 192, 1)',
          ],
          borderWidth: 1,
        },
      ],
    };

    // Graphique en camembert
    this.charts.pie.data = {
      labels: ['Revenue', 'Potential'],
      datasets: [
        {
          data: [
            this.stats.currentRevenue.value,
            this.stats.currentRevenue.value * 1.5, // Juste un exemple
          ],
          backgroundColor: ['#FF5733', '#33FF57'],
        },
      ],
    };
  }

  private loadReservations(token: string): void {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    this.http
      .get('http://localhost:8081/api/admin/reservations/0', { headers })
      .subscribe((data: any) => this.handleReservations(data));
  }

private handleReservations(response: any): void {
  // Vérifier si response contient reservationsDtoList et s'il s'agit d'un tableau
  if (response && Array.isArray(response.reservationsDtoList)) {
    this.events = response.reservationsDtoList.map((reservation: any) => {
      return {
        title: `id  ${reservation.id}`, // Titre de l'événement
        start: reservation.checkInDate, // Assurez-vous que startDate est au bon format (ISO)
        end: reservation.checkOutDate, // Assurez-vous que endDate est au bon format (ISO)
        description: reservation.roomName, // Optionnel, ajoutez des informations supplémentaires si nécessaire
        extendedProps: {
          reservationId: reservation.id, // Vous pouvez ajouter des informations supplémentaires
        },
      };
    });

    // Mettre à jour le calendrier avec les événements
    if (this.calendarComponent) {
      this.calendarComponent.getApi().addEventSource(this.events);
    }
  } else {
    console.error('La réponse des réservations n\'est pas sous forme de tableau', response);
  }
}




  private handleEventClick(info: any): void {
    // Logique d'interaction avec les événements du calendrier
    console.log(info.event.title); // Exemple : afficher le titre de l'événement cliqué
  }
}
