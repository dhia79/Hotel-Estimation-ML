import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { MainComponent } from './layouts/main/main.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AdminProfileComponent } from './admin-profile/admin-profile.component';
import { RoomsManagementComponent } from './rooms-management/rooms-management.component';
import { UserManagementComponent } from './user-management/user-management.component';
import { ReservationsManagementComponent } from './reservations-management/reservations-management.component';
import { HomeComponent } from './home/home.component';
import { AuthGuard } from './auth.guard';
import { RoomsComponent } from './rooms/rooms.component';
import { CustomerProfileComponent } from './customer-profile/customer-profile.component';
import { BookingComponent } from './booking/booking.component';
import { BookingConfirmationComponent } from './booking-confirmation/booking-confirmation.component';
import { CustomerBookingsComponent } from './customer-bookings/customer-bookings.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { ContactComponent } from './contact/contact.component';
import { BlogComponent } from './blog/blog.component';
import { ChatbotComponent } from './chatbot/chatbot.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';
import { PaymentFailComponent } from './payment-fail/payment-fail.component';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'sign-up', component: SignUpComponent },
  { path: 'rooms', component: RoomsComponent },
  { path: 'customer-profile', component: CustomerProfileComponent },
  { path: 'booking/:id', component: BookingComponent },
  { path: 'booking-confirmation', component: BookingConfirmationComponent },
  { path: 'customer-bookings', component: CustomerBookingsComponent },
  { path: 'about-us', component: AboutUsComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'chatbot', component: ChatbotComponent },
  { path: 'payment-success', component: PaymentSuccessComponent },
  { path: 'payment-fail', component: PaymentFailComponent },
  { path: 'forget-password', component: ForgetPasswordComponent},
  { path: 'reset-password', component: ResetPasswordComponent },


  {
    path: 'admin',
    component: MainComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'profile', component: AdminProfileComponent },
      { path: 'rooms-management', component: RoomsManagementComponent },
      { path: 'user-management', component: UserManagementComponent },
      {
        path: 'reservations-management',
        component: ReservationsManagementComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
