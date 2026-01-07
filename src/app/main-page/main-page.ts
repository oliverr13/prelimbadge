import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {
  hero = {
    title: 'Research Conferences',
    subtitle: 'Join our online events this 2026!',
    note: 'Register now to get rewards',
    image: 'https://gifdb.com/images/high/city-night-sky-sparkling-lights-sr0vd9w0pm81djd7.webp'
  };

  navLinks = ['Home', 'Our Partners', 'About the Organization', 'Join Us!'];

 conferences = [
    {
      city: 'Maldives',
      description:
        'The smallest nation in Asia, renowned for its turquoise waters and coral atolls, has long been a crossroads of ancient seafaring routes.',
      field: 'Environmental Sustainability and Coastal Management',
      image: 'https://lilybeachmaldives.com/wp-content/uploads/2021/12/DJI_0056-1600x1067-1-1030x687.jpg'
    },
    {
      city: 'Florence',
      description:
        'Cradle of the Renaissance in Italy and a world-renowned hub for Humanities and Arts.',
      field: 'Humanities and Arts',
      image: 'https://tourismmedia.italia.it/is/image/mitur/20210401173629-firenze-toscana-gettyimages-1145040590-2?wid=1600&hei=900&fit=constrain,1&fmt=webp',
    },
    {
      city: 'Tokyo',
      description:
        'Capital city of Japan and a global leader in Science and Technology.',
      field: 'Science and Technology',
      image: 'https://media.audleytravel.com/-/media/images/home/north-asia-and-russia/japan/activities/tokyo-gettyimages-1131743616-1000x3000.jpg?q=60&w=1920&h=685',
    },
    {
      city: 'Cairo',
      description:
        'A historic metropolis at the heart of Egypt, where tradition meets contemporary culture.',
      field: 'Archaeology and Ancient Civilizations',
      image: 'https://deih43ym53wif.cloudfront.net/pyramids-cairo-egypt-shutterstock_625848488_e692c4a88a.jpeg',
    }
  ];
}
