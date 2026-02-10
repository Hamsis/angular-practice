# VPlus Practice - Angular 17.3.12 + Express.js 5.1.0

A full-stack development template featuring:
- **Frontend**: Angular 17.3.12 with standalone components
- **Backend**: Express.js 5.1.0 API server with JavaScript CommonJS

## Project Structure

```
vplus-practice/
├── frontend/              # Angular 17 application
│   ├── src/
│   │   ├── app/          # Application components
│   │   ├── assets/       # Static assets
│   │   ├── environments/ # Environment configurations
│   │   ├── styles.css    # Global styles
│   │   ├── main.ts       # Bootstrap file
│   │   └── index.html    # Entry HTML
│   ├── angular.json      # Angular CLI configuration
│   └── package.json      # Frontend dependencies
│
├── backend/               # Express.js API server
│   ├── src/
│   │   └── index.js      # Main server file
│   └── package.json      # Backend dependencies
│
├── .github/
│   └── copilot-instructions.md
├── .gitignore
├── README.md
└── package.json          # Root workspace package
```

## Prerequisites

- Node.js (18.x or higher)
- npm or yarn

## Setup & Installation

1. **Install dependencies**:
   ```bash
   npm install
   cd frontend && npm install
   cd ../backend && npm install
   cd ..
   ```

2. **Configure backend environment**:
   ```bash
   cd backend
   cp .env.example .env
   cd ..
   ```

## Running the Application

### Development Mode
Start both frontend and backend concurrently:
```bash
npm start
```

Or run them separately:
```bash
# Terminal 1 - Start frontend
npm run client

# Terminal 2 - Start backend
npm run server
```

**Location**:
- Frontend: http://localhost:4200
- API: http://localhost:3000/api

### Production Build
```bash
# Build frontend for production
cd frontend
npm run build
cd ..
```

## API Endpoints

### Health Check
- **GET** `/api/health` - Returns server health status

### Welcome
- **GET** `/api/` - Returns welcome message

## Available Scripts

### Root Level
- `npm start` - Run both frontend and backend concurrently
- `npm run client` - Start Angular development server
- `npm run server` - Start Express API server
- `npm run build` - Build Angular frontend for production

### Frontend
```bash
cd frontend
npm start          # Start dev server
npm run build      # Production build
npm run test       # Run tests
npm run lint       # Run linter
```

### Backend
```bash
cd backend
npm start          # Run server
npm run dev        # Run server (same as start)
```

## Technology Stack

### Frontend
- **Angular 17.3.12** - Frontend framework
- **TypeScript 5.2** - Type-safe development
- **RxJS 7.8** - Reactive programming
- **Angular Router** - Client-side routing

### Backend
- **Express.js 5.1.0** - Web server framework
- **JavaScript CommonJS** - Native Node.js modules
- **CORS 2.8** - Cross-origin resource sharing
- **dotenv 16.3** - Environment variables

## Development Tips

1. **CORS Configuration**: The backend includes CORS middleware configured to accept requests from the frontend.

2. **Environment Variables**: Create a `.env` file in the backend directory based on `.env.example`.

3. **Frontend TypeScript**: The Angular frontend uses TypeScript with strict mode enabled.

4. **Standalone Components**: Angular app uses standalone components and tree-shaking for smaller bundle sizes.

5. **Backend JavaScript**: The Express backend runs native JavaScript CommonJS with no build step required.

## Testing

Frontend tests can be run with:
```bash
cd frontend
npm test
```

## Building for Production

1. Build the frontend:
   ```bash
   npm run build
   ```

2. The production build will be available at:
   - Frontend: `frontend/dist/vplus-app/`

3. The backend runs directly from source (no build needed):
   ```bash
   cd backend
   npm start
   ```

## Troubleshooting

- **Port already in use**: Change the PORT in `backend/.env` or modify the frontend serve configuration
- **CORS errors**: Ensure the backend's CORS configuration matches your frontend URL
- **Module not found**: Run `npm install` in both frontend and backend directories

## Next Steps

1. Implement additional API endpoints in the backend
2. Create more Angular components and services
3. Implement authentication/authorization
4. Add database integration to the backend
5. Set up deployment pipeline

## License

MIT
