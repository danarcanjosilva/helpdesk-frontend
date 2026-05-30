import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TicketService } from './services/ticket.service';
import { Ticket } from './models/ticket';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  tickets: Ticket[] = [];

  newTicket: Ticket = {
    title: '',
    description: '',
    status: 'Open'
  };

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    this.ticketService.getTickets().subscribe({
      next: (data) => {
        this.tickets = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  createTicket(): void {

    if (!this.newTicket.title || !this.newTicket.description) {
      return;
    }

    this.ticketService.createTicket(this.newTicket).subscribe({
      next: () => {

        this.newTicket = {
          title: '',
          description: '',
          status: 'Open'
        };

        this.loadTickets();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
