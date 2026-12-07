import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-payment-success',
  template: `
    <h2>Payment Status</h2>
    <p *ngIf="paymentStatus">{{ paymentStatus }}</p>
  `
})
export class PaymentSuccessComponent implements OnInit {
  paymentStatus: string | null = null;
  paymentId: string | null = null;

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit() {
    // Get payment_id from query parameters
    this.route.queryParams.subscribe(params => {
      this.paymentId = params['payment_id'];
      if (this.paymentId) {
        this.verifyPaymentStatus(this.paymentId);
      } else {
        this.paymentStatus = 'No payment ID found in URL';
      }
    });
  }

  verifyPaymentStatus(paymentId: string) {
    this.http.get(`http://localhost:8081/api/payments/status/${paymentId}`)
      .subscribe({
        next: (response: any) => {
          // Assuming your backend returns 'result' with 'payment_status' or similar
          if (response?.result) {
            const status = response.result.payment_status || response.result.state || response.result.status;
            this.paymentStatus = `Payment status: ${status}`;
          } else if (response.error) {
            this.paymentStatus = `Error: ${response.error}`;
          } else {
            this.paymentStatus = 'Could not determine payment status';
          }
        },
        error: err => {
          this.paymentStatus = `Error checking payment status: ${err.message || err.statusText}`;
        }
      });
  }
}
