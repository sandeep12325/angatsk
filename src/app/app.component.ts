import { Component, effect } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { DashboardComponent } from "./dashboard/dashboard.component";
import { ApiService } from './service/api.service';
import { PaymentTabComponent } from "./coposite/payment-tab/payment-tab.component";
import { AuthService } from './service/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DashboardComponent, PaymentTabComponent, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  routesList = [
    { name: 'Dashboard / Home', path: '/dashboard' },
    { name: 'Login', path: '/login' },
    { name: 'Pagination', path: '/pagination' },
    { name: 'Sub-UnSub', path: '/sub' },
    { name: 'Signal', path: '/Signal' },
    { name: 'Object', path: '/object' },
    { name: 'Mailer', path: '/mailer' },
    { name: 'Filter', path: '/filter' },
    { name: 'HTML', path: '/html' },
    { name: 'Model / Employee', path: '/model' },
    { name: 'Student', path: '/student' },
    { name: 'Project', path: '/project' },
    { name: 'Nested-Form (Grandparent)', path: '/nested-form' },
    { name: 'User Reg Module', path: '/reg' },
    { name: 'Hotel Quotation Module', path: '/hotel' },
    { name: 'Composite / Payment Tab Module', path: '/complate' },
    { name: '🛍️ E-Commerce Portal', path: '/ecommerce' },
    { name: '🎓 Student Manager Form', path: '/userform' }
  ];
  newhoteldata: any[] = []
  hotelBookings = [
    {
      hindex: 101,
      RT: 1,
      hotel: {
        id: 1,
        name: "Taj Hotel",
        city: "Delhi",
        rating: 5
      },
      RTselected: [
        {
          roomId: 201,
          roomType: "Deluxe Room",
          price: 3500
        }
      ]
    },
    {
      hindex: 102,
      RT: 2,
      hotel: {
        id: 2,
        name: "Oberoi Hotel",
        city: "Mumbai",
        rating: 5
      },
      RTselected: [
        {
          roomId: 202,
          roomType: "Luxury Room",
          price: 5000
        }
      ]
    },
    {
      hindex: 103,
      RT: 3,
      hotel: {
        id: 3,
        name: "Radisson",
        city: "Bangalore",
        rating: 4
      },
      RTselected: [
        {
          roomId: 203,
          roomType: "Suite Room",
          price: 6500
        }
      ]
    },
    {
      hindex: 104,
      RT: 1,
      hotel: {
        id: 4,
        name: "Hyatt",
        city: "Chennai",
        rating: 5
      },
      RTselected: [
        {
          roomId: 204,
          roomType: "Executive Room",
          price: 4500
        }
      ]
    },
    {
      hindex: 105,
      RT: 2,
      hotel: {
        id: 5,
        name: "ITC Grand",
        city: "Kolkata",
        rating: 5
      },
      RTselected: [
        {
          roomId: 205,
          roomType: "Premium Room",
          price: 5500
        }
      ]
    }
  ];
  title = 'angtask';
  html: SafeHtml;
  constructor(
    private apser: ApiService,
    private router: Router,
    public authService: AuthService,
    private sanitizer: DomSanitizer
  ) {
    this.html = this.sanitizer.bypassSecurityTrustHtml(
      `<h1>Helddlo</h1><script>alert("Hack")</script>`
    );

    effect(() => {

      // console.log("call signal", this.apser.trigger());
    })
  }
  content =
    '<h1>Helddlo</h1><script>alert("Hack")</script>';

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  get isFirstTimeLogin(): boolean {
    return this.authService.isFirstTimeLogin();
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  onRouteSelect(event: Event) {
    const target = event.target as HTMLSelectElement;
    if (target.value) {
      this.router.navigateByUrl(target.value);
    }
  }

  ngOnInit() {
    this.apser.getuser().subscribe((res) => {
      // console.log(res)
    })

    // console.log(this.hotelBookings);

    this.makequationdata()

  }

  makequationdata() {

    this.hotelBookings.forEach(($hotel) => {
      switch ($hotel.RT) {
        case 1:
          {
            // console.log(`hotel default ${$hotel.RT}`);
          }
          break;
        case 2:
          let selec = 2;
          for (let x = 1; x < selec; x++) {
            // console.log(`hotel default ${$hotel.RT}`);
            $hotel.RTselected.push($hotel.RTselected?.[0])
          }; break;
        default:
          // console.log(`hotel default ${$hotel.RT}`);
          break;
      }
    })
    // console.log(this.hotelBookings);


  }

  Onelete(hotel: number, roomindex: number) {
    if (this.hotelBookings.length == 1 && this.hotelBookings[hotel].RTselected.length == 1) {
      return
    }
    if (this.hotelBookings[hotel].RTselected.length == 1) {
      this.hotelBookings.splice(hotel, 1);
      return
    }


    this.hotelBookings[hotel].RTselected.splice(roomindex, 1)
  }

  data = {
    marks: 50,
    test: 0,
  }
  onsubmit() {
    this.data.test = this.data.marks
    console.log(this.data);
  }

}
