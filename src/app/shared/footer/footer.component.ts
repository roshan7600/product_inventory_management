// import { Component } from '@angular/core';
// import emailjs from '@emailjs/browser';
// @Component({
//   selector: 'app-footer',
//   templateUrl: './footer.component.html',
//   styleUrls: ['./footer.component.css']
// })
// export class FooterComponent {
//   email: string = '';
//   feedback: string = '';

//   // This method will be called when the form is submitted
//   onSubmit() {
//     emailjs.init('cQGhO-xUFnIVB1Z7j');
//     emailjs.send("service_4v0wboe","template_tdj0417",{
//       email: "soumyamoharana397@gmail.com",
//       });
//       alert('thank you for your feedback');
//   }
 
// }
import { Component, OnInit } from '@angular/core';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  name: string = '';
  email: string = '';
  phone: string = '';
  feedback: string = '';
  rating: string = '';

  ngOnInit() {
    emailjs.init('cQGhO-xUFnIVB1Z7j'); // Initialize EmailJS once when the component loads
  }

  onSubmit() {
    if (!this.name || !this.email || !this.phone || !this.feedback || !this.rating) {
      alert('Please fill in all fields.');
      return;
    }

    const templateParams = {
      name: this.name,
      email: this.email,
      phone: this.phone,
      feedback: this.feedback,
      rating: this.rating
    };

    emailjs.send('service_4v0wboe', 'template_l6go1aw', templateParams, 'cQGhO-xUFnIVB1Z7j') // Ensure public key is included
      .then(response => {
        alert('Thank you for your feedback!');
        this.resetForm(); // Reset form after successful submission
      })
      .catch(error => {
        console.error('Error sending email:', error);
        alert('Failed to send feedback. Please try again.');
      });
  }

  resetForm() {
    this.name = '';
    this.email = '';
    this.phone = '';
    this.feedback = '';
    this.rating = '';
  }
}
