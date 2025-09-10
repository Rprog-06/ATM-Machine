# ATM Simulator Frontend

A modern React frontend for the ATM Simulation application.

## Features

- **Login Screen**: Secure PIN-based authentication
- **Balance Inquiry**: View current account balance
- **Deposit**: Add money to your account
- **Withdraw**: Withdraw money with quick amount buttons
- **Transfer**: Send money to other accounts
- **Transaction History**: View all past transactions
- **Responsive Design**: Works on desktop and mobile devices

## Demo Accounts

- Account: `100001`, PIN: `1234`
- Account: `100002`, PIN: `4321`

## Setup Instructions

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm start
   ```

3. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── LoginScreen.js
│   │   └── MainMenu.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## API Integration

The frontend communicates with the Spring Boot backend through REST APIs:

- `GET /api/accounts/{accountNumber}/balance` - Get account balance
- `POST /api/accounts/{accountNumber}/deposit` - Deposit money
- `POST /api/accounts/{accountNumber}/withdraw` - Withdraw money
- `POST /api/accounts/transfer` - Transfer money between accounts
- `GET /api/accounts/{accountNumber}/transactions` - Get transaction history
- `POST /api/accounts/register` - Register new account

## Technologies Used

- React 18
- Axios for HTTP requests
- Modern CSS with Flexbox/Grid
- Responsive design principles
