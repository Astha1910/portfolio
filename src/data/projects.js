// type must be: 'web', 'iot' or 'desktop'.
// Paste your GitHub repo URL into `code` (and a live link into `demo`). Leave '' to hide a button.
export const projects = [
  {
    id: 1, title: 'Khojsetu – Lost & Found', type: 'web',
    desc: 'A web-based Lost & Found management system built with the MVC architecture.',
    points: ['Secure user authentication, item reporting, tracking and ownership claim verification.', 'Admin dashboard to manage users, reported items and claim requests.'],
    tags: ['Java', 'Servlets', 'JSP', 'JDBC', 'PostgreSQL'], demo: '', code: '',
  },
  {
    id: 2, title: 'Weather App', type: 'web',
    desc: 'A responsive weather station app showing real-time weather from the OpenWeather API.',
    points: ['Glassmorphic UI with weather-based themes, animated gauges and live date/time.', 'City search with loading states and friendly error handling.'],
    tags: ['HTML', 'CSS', 'JavaScript', 'OpenWeather API'], demo: '', code: '',
  },
  {
    id: 3, title: 'Rain-Sensing Autonomous Cover', type: 'iot',
    desc: 'An Arduino system that automatically deploys and retracts a protective cover when it rains. Received SSIP funding.',
    points: ['Threshold-based control algorithm using a rain sensor and L298N motor driver.', 'Low-cost, modular design for homes, farms and small industries.'],
    tags: ['Arduino Uno', 'C++', 'L298N'], demo: '', code: '',
  },
  {
    id: 4, title: 'Tower of Hanoi Game', type: 'desktop',
    desc: 'A graphical Tower of Hanoi puzzle with recursive move logic and an interactive GUI.',
    points: [],
    tags: ['Java', 'AWT'], demo: '', code: '',
  },
  {
    id: 5, title: 'Ultrasonic Distance Indicator', type: 'iot',
    desc: 'Real-time distance measurement with the HC-SR04 sensor, with a buzzer and LED alerts for nearby objects.',
    points: [],
    tags: ['Arduino', 'HC-SR04'], demo: '', code: '',
  },
]
