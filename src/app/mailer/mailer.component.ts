import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-mailer',
  standalone: true,
  imports: [],
  templateUrl: './mailer.component.html',
  styleUrl: './mailer.component.scss'
})
export class MailerComponent {

  emailTemplate!: SafeHtml;

  // Dynamic Data Array
  passengers = [
    {
      name: 'Rahul Sharma',
      flightType: 'Single',
      dob: '12-05-1998'
    },
    {
      name: 'Amit Kumar',
      flightType: 'Round Trip',
      dob: '22-08-1995'
    },
    {
      name: 'Neha Singh',
      flightType: 'Single',
      dob: '10-01-2000'
    }
  ];

  constructor(private sanitizer: DomSanitizer) { }

  ngOnInit() {

    this.emailTemplate =
      this.sanitizer.bypassSecurityTrustHtml(
        this.sendemailer()
      );

  }

  sendemailer() {

    // Loop for table rows




    return `

    <div style="
      max-width:700px;
      background:#ffffff;
      margin:auto;
      padding:20px;
      border-radius:10px;
      border:1px solid #ddd;
      font-family:Arial,sans-serif;
    ">

      <h2 style="
        text-align:center;
        color:#333333;
        margin-bottom:20px;
      ">
        Flight Booking Details
      </h2>

      <table style="
        width:100%;
        border-collapse:collapse;
      ">

        <tr>

          <th style="
            background:#007bff;
            color:white;
            padding:12px;
            border:1px solid #dddddd;
          ">
            Passenger Name
          </th>

          <th style="
            background:#007bff;
            color:white;
            padding:12px;
            border:1px solid #dddddd;
          ">
            Flight Type
          </th>

          <th style="
            background:#007bff;
            color:white;
            padding:12px;
            border:1px solid #dddddd;
          ">
            DOB
          </th>

        </tr>

        ${this.retundata()}

      </table>

    </div>

    `;
  }


  retundata() {
   let str=''
    const rows = this.passengers.forEach((item) => {

      str+= `

        <tr>

          <td style="
            padding:12px;
            border:1px solid #dddddd;
            text-align:center;
          ">
            ${item.name}
          </td>

          <td style="
            padding:12px;
            border:1px solid #dddddd;
            text-align:center;
          ">
            ${item.flightType}
          </td>

          <td style="
            padding:12px;
            border:1px solid #dddddd;
            text-align:center;
          ">
            ${item.dob}
          </td>

        </tr>

      `;

    });
    console.log(str);
    
    return str
  }

}