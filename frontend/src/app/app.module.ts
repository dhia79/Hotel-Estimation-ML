import { NgModule } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule } from '@angular/common/http';

import { BrowserModule } from '@angular/platform-browser';
import { NgChartsModule } from 'ng2-charts';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms'; 
import { FullCalendarModule } from '@fullcalendar/angular';


import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { MainComponent } from './layouts/main/main.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AdminProfileComponent } from './admin-profile/admin-profile.component';
import { RoomsManagementComponent } from './rooms-management/rooms-management.component';
import { UserManagementComponent } from './user-management/user-management.component';
import { ReservationsManagementComponent } from './reservations-management/reservations-management.component';
import { SideBarComponent } from './side-bar/side-bar.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { HomeComponent } from './home/home.component';
import { RoomsComponent } from './rooms/rooms.component';
import { CustomerProfileComponent } from './customer-profile/customer-profile.component';
import { BookingComponent } from './booking/booking.component';
import { BookingConfirmationComponent } from './booking-confirmation/booking-confirmation.component';
import { CustomerBookingsComponent } from './customer-bookings/customer-bookings.component';
import { BlogComponent } from './blog/blog.component';
import { ContactComponent } from './contact/contact.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { ChatbotComponent } from './chatbot/chatbot.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { PaymentFailComponent } from './payment-fail/payment-fail.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    MainComponent,
    AdminDashboardComponent,
    AdminProfileComponent,
    RoomsManagementComponent,
    UserManagementComponent,
    ReservationsManagementComponent,
    SideBarComponent,
    SignUpComponent,
    HomeComponent,
    RoomsComponent,
    CustomerProfileComponent,
    BookingComponent,
    BookingConfirmationComponent,
    CustomerBookingsComponent,
    BlogComponent,
    ContactComponent,
    AboutUsComponent,
    ChatbotComponent,
    PaymentSuccessComponent,
    ForgetPasswordComponent,
    ResetPasswordComponent,
    PaymentFailComponent,
  ],
  imports: [
    BrowserModule,
    NgChartsModule,
    FormsModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FullCalendarModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
