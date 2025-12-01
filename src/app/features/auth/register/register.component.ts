// import { Component } from '@angular/core';
// import { AuthService } from '../../../core/auth.service';

// @Component({
//   selector: 'app-register',
//   templateUrl: './register.component.html',
//   styleUrls: ['./register.component.css']
// })
// export class RegisterComponent {
//   countryCodes: string[] = ['+91', '+1', '+44', '+61', '+81'];
//   selectedCountryCode: string = '+91';

//   constructor(private authService: AuthService) { }

//   onRegister(form: any): void {
//     if (form.valid) {
//       console.log("fsfds");
//       const registerData = { 
//         ...form.value, 
//         mobileNumber: this.selectedCountryCode + form.value.mobileNumber 
//       };
//       this.authService.register(registerData).subscribe(() => {
//         alert('Registration successful!');
//       });
//     } else {
//       alert('Please fill out all required fields.');
//     }
//   }
// }
// import { Component } from '@angular/core';
// import { AuthService } from '../../../core/auth.service';
// import emailjs from '@emailjs/browser';

// @Component({
//   selector: 'app-register',
//   templateUrl: './register.component.html',
//   styleUrls: ['./register.component.css']
// })
// export class RegisterComponent {
//   countryCodes: string[] = ['+91', '+1', '+44', '+61', '+81'];
//   selectedCountryCode: string = '+91';

//   constructor(private authService: AuthService) {}

//   onRegister(form: any): void {
//     if (form.valid) {
//       const registerData = { 
//         ...form.value, 
//         mobileNumber: this.selectedCountryCode + form.value.mobileNumber 
//       };

//       console.log('Register Data:', registerData);

//       if (!registerData.email || registerData.email.trim() === '') {
//         console.error('Error: Email is missing.');
//         return;
//       }

//       this.authService.register(registerData).subscribe(
//         () => {
//           alert('Registration successful!');
//           this.sendWelcomeEmail(registerData);
//         },
//         (error) => {
//           console.error('Registration Error:', error);
//           alert('Registration failed. Please try again.');
//         }
//       );
//     } else {
//       alert('Please fill out all required fields.');
//     }
//   }

//   sendWelcomeEmail(userData: any) {
//     console.log('Sending email to:', userData.email);

//     if (!userData.email || userData.email.trim() === '') {
//       console.error('Error: Recipient email is empty. Email not sent.');
//       return;
//     }

//     const templateParams = {
//       email: userData.email,
//       name: `${userData.firstName} ${userData.lastName}`
//     };

//     console.log('EmailJS Template Params:', templateParams);

//     emailjs
//       .send('service_4v0wboe', 'template_zavierb', templateParams, 'cQGhO-xUFnIVB1Z7j')
//       .then(
//         (response) => {
//           console.log('Welcome Email sent successfully!', response);
//         },
//         (error) => {
//           console.error('Error sending email:', error);
//         }
//       );
//   }
// }
// import { Component } from '@angular/core';
// import { AuthService } from '../../../core/auth.service';
// import emailjs from '@emailjs/browser';

// @Component({
//   selector: 'app-register',
//   templateUrl: './register.component.html',
//   styleUrls: ['./register.component.css']
// })
// export class RegisterComponent {
//   countryCodes: string[] = ['+91', '+1', '+44', '+61', '+81'];
//   selectedCountryCode: string = '+91';

//   constructor(private authService: AuthService) {}

//   onRegister(form: any): void {
//     if (form.valid) {
//       const registerData = { 
//         ...form.value, 
//         mobileNumber: this.selectedCountryCode + form.value.mobileNumber 
//       };

//       console.log('Register Data:', registerData);

//       if (!registerData.email || registerData.email.trim() === '') {
//         console.error('Error: Email is missing.');
//         return;
//       }

//       this.authService.register(registerData).subscribe(
//         () => {
//           alert('Registration successful!');
//           this.sendWelcomeEmail(registerData);
//         },
//         (error) => {
//           console.error('Registration Error:', error);
//           alert('Registration failed. Please try again.');
//         }
//       );
//     } else {
//       alert('Please fill out all required fields.');
//     }
//   }

//   sendWelcomeEmail(userData: any) {
//     console.log('Sending email to:', userData.email);

//     if (!userData.email || userData.email.trim() === '') {
//       console.error('Error: Recipient email is empty. Email not sent.');
//       return;
//     }

//     const templateParams = {
//       email: userData.email,
//       user_name: `${userData.firstName} ${userData.lastName}`,
//       user_password: userData.password  // Include password in the email
//     };

//     console.log('EmailJS Template Params:', templateParams);

//     emailjs
//       .send('service_4v0wboe', 'template_zavierb', templateParams, 'cQGhO-xUFnIVB1Z7j')
//       .then(
//         (response) => {
//           console.log('Welcome Email sent successfully!', response);
//         },
//         (error) => {
//           console.error('Error sending email:', error);
//         }
//       );
//   }
// }
import { Component } from '@angular/core';
import { AuthService } from '../../../core/auth.service';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  countryCodes: string[] = ['+91', '+1', '+44', '+61', '+81'];
  selectedCountryCode: string = '+91';

  constructor(private authService: AuthService) {}

  onRegister(form: any): void {
    if (form.valid) {
      const registerData = { 
        ...form.value, 
        mobileNumber: this.selectedCountryCode + form.value.mobileNumber 
      };

      console.log('Register Data:', registerData);

      if (!registerData.email || registerData.email.trim() === '') {
        console.error('Error: Email is missing.');
        return;
      }

      // Check if user already exists
      this.authService.checkUserExists(registerData.email).subscribe(
        (userExists: boolean) => {
          if (userExists) {
            alert('User already exists with this email.');
            return;
          }

          // If user does not exist, proceed with registration
          this.authService.register(registerData).subscribe(
            () => {
              alert('Registration successful!');
              this.sendWelcomeEmail(registerData);
            },
            (error) => {
              console.error('Registration Error:', error);
              alert('Registration failed. Please try again.');
            }
          );
        },
        (error) => {
          console.error('Error checking user existence:', error);
          alert('An error occurred while checking user existence.');
        }
      );
    } else {
      alert('Please fill out all required fields.');
    }
  }

  sendWelcomeEmail(userData: any) {
    console.log('Sending email to:', userData.email);

    if (!userData.email || userData.email.trim() === '') {
      console.error('Error: Recipient email is empty. Email not sent.');
      return;
    }

    const templateParams = {
      email: userData.email,
      user_name: `${userData.firstName} ${userData.lastName}`,
      user_password: userData.password // Include password in the email
    };

    console.log('EmailJS Template Params:', templateParams);

    emailjs
      .send('service_4v0wboe', 'template_zavierb', templateParams, 'cQGhO-xUFnIVB1Z7j')
      .then(
        (response) => {
          console.log('Welcome Email sent successfully!', response);
        },
        (error) => {
          console.error('Error sending email:', error);
        }
      );
  }
}



