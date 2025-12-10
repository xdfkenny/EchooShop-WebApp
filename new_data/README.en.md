# UName ERP - Enterprise Resource Planning System

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">
  An efficient and scalable ERP system backend built with <a href="http://nodejs.org" target="_blank">Node.js</a> and <a href="https://nestjs.com/" target="_blank">NestJS</a>.
</p>

---

**📖 Language**: [English](README.en.md) | [中文](README.md)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Technology Stack](#technology-stack)
- [Core Features](#core-features)
- [Module Architecture](#module-architecture)
- [Quick Start](#quick-start)
- [API Documentation](#api-documentation)
- [Configuration](#configuration)
- [Permission System](#permission-system)
- [Deployment Guide](#deployment-guide)
- [Development Guide](#development-guide)
- [Project Structure](#project-structure)
- [Contributing](#contributing)

## 🎯 Overview

UName ERP is a modern enterprise resource planning system designed for small and medium-sized enterprises. The system adopts a modular architecture, providing complete business process management including order management, inventory control, financial processing, user permissions, and other core functionalities.

### Key Features

- 🔐 **Complete Authentication & Authorization System** - JWT-based security authentication and fine-grained permission control
- 💱 **Multi-Currency Support** - Support for multi-currency transactions and real-time exchange rate conversion
- 📦 **Product Management** - Complete product lifecycle management including categories, inventory, and pricing
- 🛒 **Order Processing** - Flexible order creation, modification, and settlement workflows
- 📊 **Logging & Auditing** - Comprehensive operation logging and analysis
- ⚙️ **System Configuration** - Flexible system settings and parameter configuration
- 🖨️ **Print Support** - Multi-format document printing functionality
- 📱 **API-First** - RESTful API design supporting multi-platform integration

## 🛠️ Technology Stack

### Backend Framework
- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type-safe JavaScript superset
- **TypeORM** - Modern ORM framework
- **PostgreSQL** - High-performance relational database

### Core Dependencies
- **JWT** - JSON Web Token authentication
- **BCrypt** - Password encryption
- **Class Validator** - Data validation
- **Swagger** - Automatic API documentation generation
- **Sharp** - Image processing
- **Decimal.js** - High-precision numeric calculations

### Development Tools
- **Jest** - Unit testing framework
- **ESLint** - Code quality checking
- **Prettier** - Code formatting
- **Docker** - Containerized deployment

## 🏗️ Core Features

### Authentication & Authorization (Auth Module)
- JWT-based user authentication
- Refresh token mechanism
- Role-based access control (RBAC)
- Fine-grained permission management
- Public route decorator support

### User Management (User Module)
- User registration, login, logout
- User information management
- User role assignment
- Password reset functionality

### Permission System (Permission Module)
- Dynamic permission configuration
- Role permission inheritance
- Permission aggregation service
- Permission guards and decorators

### Currency & Exchange Rate (Currency Module)
- Multi-currency support
- Real-time exchange rate management
- Currency exchange calculation
- Exchange rate history
- Base currency configuration

### Product Management (Product Module)
- Product information management
- Category hierarchy management
- Inventory control
- Pricing strategies
- Cost management
- Barcode support

### Order Management (Order Module)
- Order creation and modification
- Customer management
- Parked order functionality
- Payment processing
- Cashier shift management
- Order settlement

### Purchase Management (Purchase Module)
- Supplier management
- Purchase orders
- Inbound management
- Purchase analysis

### Device Management (Device Module)
- Device registration
- Device status monitoring
- Device permission control

### Logging System (Log Module)
- Operation logging
- Batch event recording
- Log query and filtering
- Statistical analysis
- Log cleanup and archiving

### System Settings (Setting Module)
- Global configuration management
- Company information settings
- System parameter configuration
- Module initialization status

### File Upload (Upload Module)
- File upload service
- Image processing
- Static file serving

### Print Functionality (Print Module)
- Template management
- Tax printing support
- Multi-format document generation

## 📁 Module Architecture

```
src/
├── auth/                    # Authentication module
│   ├── core/               # Authentication core functionality
│   └── strategies/         # JWT strategies
├── permission/             # Permission management module
│   ├── core/               # Permission core functionality
│   └── role/               # Role management
├── user/                   # User management module
├── currency/               # Currency exchange rate module
│   ├── core/               # Currency core functionality
│   └── exchange-rate/      # Exchange rate management
├── product/                # Product management module
│   ├── core/               # Product core functionality
│   ├── category/           # Product categories
│   └── inventory/          # Inventory management
├── order/                  # Order management module
│   ├── core/               # Order core functionality
│   ├── customer/           # Customer management
│   ├── parked-order/       # Parked orders
│   ├── payment/            # Payment management
│   ├── payment-method/     # Payment methods
│   └── settlement/         # Settlement management
├── purchase/               # Purchase management module
│   ├── core/               # Purchase core functionality
│   ├── supplier/           # Supplier management
│   └── inbound/            # Inbound management
├── device/                 # Device management module
├── log/                    # Logging module
├── setting/                # System settings module
├── upload/                 # File upload module
├── print/                  # Print module
├── common/                 # Common components
│   ├── decorators/         # Decorators
│   ├── dto/               # Data transfer objects
│   ├── guards/            # Guards
│   └── transformers/      # Data transformers
└── shared/                # Shared module
```

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- PostgreSQL >= 13.0
- npm >= 8.0.0

### Installation Steps

1. **Clone the project**
   ```bash
   git clone https://github.com/MixGeeker/UnameERP.git
   cd UnameERP
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment configuration**
   ```bash
   cp .env.example .env
   # Edit .env file to configure database connection and other settings
   ```

4. **Database setup**
   ```bash
   # Create database
   createdb uname_erp
   
   # Run database migrations
   npm run migration:run
   ```

5. **Start the application**
   ```bash
   # Development mode
   npm run start:dev
   
   # Production mode
   npm run build
   npm run start:prod
   ```

### Docker Deployment

```bash
# Development environment
docker-compose up -d

# Production environment
docker-compose -f docker-compose.prod.yml up -d
```

## 📚 API Documentation

After the application starts, you can access the API documentation at:

- **Swagger UI**: http://localhost:3000/api-docs-ui
- **JSON Documentation**: http://localhost:3000/api-docs

### Authentication

API uses Bearer Token authentication:

```http
Authorization: Bearer <your-jwt-token>
```

### Major Endpoints

#### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/refresh` - Refresh token

#### User Management
- `GET /users` - Get user list
- `GET /users/:id` - Get user details
- `PUT /users/:id` - Update user information

#### Product Management
- `GET /products` - Get product list
- `POST /products` - Create product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

#### Order Management
- `GET /orders` - Get order list
- `POST /orders` - Create order
- `PUT /orders/:id` - Update order
- `POST /orders/:id/settle` - Order settlement

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Service port | 3000 |
| `DATABASE_HOST` | Database host | localhost |
| `DATABASE_PORT` | Database port | 5432 |
| `DATABASE_USERNAME` | Database username | - |
| `DATABASE_PASSWORD` | Database password | - |
| `DATABASE_DATABASE` | Database name | - |
| `JWT_SECRET` | JWT secret key | - |
| `JWT_REFRESH_SECRET` | Refresh token secret key | - |

### System Configuration

System configuration is managed through the `/setting` endpoint:

```typescript
{
  "companyName": "UName",
  "taxId": "J-1234567890",
  "address": ["Street 1", "City"],
  "config": {
    "allowCrossCurrencyOrderModification": false,
    "reloadPriceOnOrderModification": false,
    "init": {
      "currency": true,
      "user": true
    }
  }
}
```

## 🔐 Permission System

UName ERP adopts a Role-Based Access Control (RBAC) system supporting fine-grained permission management.

### Permission Model

The system uses a role-oriented permission model, with each module defining specific permission sets:

#### Product Module Permissions
- `product:view` - View product information
- `product:edit` - Edit product information
- `product:category:manage` - Manage product categories
- `product:inventory:manage` - Manage product inventory
- `product:pricing:manage` - Manage product pricing
- `product:cost:view` - View product costs
- `product:cost:manage` - Manage product costs
- `product:admin` - Product module administration

### Permission Inheritance

Higher-level permissions automatically include lower-level permissions, forming a clear permission hierarchy:

- `product:admin` includes all other permissions
- `product:edit` includes `product:view`
- `product:category:manage` includes `product:view`

### Usage Example

```typescript
@Controller('products')
export class ProductController {
  @Get()
  @RequirePermissions(PRODUCT_PERMISSIONS.VIEWER)
  findAll() {
    // View product list
  }

  @Post()
  @RequirePermissions(PRODUCT_PERMISSIONS.EDITOR)
  create() {
    // Create product
  }
}
```

## 🚀 Deployment Guide

### Production Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Configure environment variables**
   ```bash
   export NODE_ENV=production
   export PORT=3000
   export DATABASE_HOST=your-db-host
   # ... other environment variables
   ```

3. **Start the application**
   ```bash
   npm run start:prod
   ```

### Docker Deployment

Use the provided Docker configuration:

```bash
# Build image
docker build -t uname-erp .

# Run container
docker run -p 3000:3000 --env-file .env uname-erp
```

### Reverse Proxy Configuration

Nginx configuration example:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 👨‍💻 Development Guide

### Code Standards

The project uses ESLint and Prettier to ensure code quality:

```bash
# Code checking
npm run lint

# Code formatting
npm run format

# Type checking
npm run build
```

### Testing

```bash
# Run unit tests
npm test

# Run tests with coverage report
npm run test:cov

# Run E2E tests
npm run test:e2e
```

### Database Migration

```bash
# Create migration file
npm run migration:create -- -n MigrationName

# Run migrations
npm run migration:run

# Rollback migration
npm run migration:revert
```

### Adding New Modules

1. Create module directory structure
2. Implement core functionality
3. Define permission constants
4. Add routes and controllers
5. Write test cases
6. Update API documentation

### Permission System Extension

To add permission support for new modules:

1. Create `permission.constants.ts` in the module directory
2. Define permission constants
3. Use `@RequirePermissions` decorator in controllers
4. Update permission aggregation service

## 📂 Project Structure

```
UnameERP/
├── src/                     # Source code directory
│   ├── main/               # Main application module
│   ├── auth/               # Authentication module
│   ├── user/               # User module
│   ├── permission/         # Permission module
│   ├── currency/           # Currency module
│   ├── product/            # Product module
│   ├── order/              # Order module
│   ├── purchase/           # Purchase module
│   ├── device/             # Device module
│   ├── log/                # Logging module
│   ├── setting/            # Settings module
│   ├── upload/             # Upload module
│   ├── print/              # Print module
│   ├── common/             # Common components
│   ├── shared/             # Shared module
│   ├── database/           # Database module
│   └── module-init/        # Module initialization
├── test/                   # Test files
├── uploads/                # Upload files directory
├── .env.example           # Environment variable example
├── docker-compose.yml     # Docker development environment
├── docker-compose.prod.yml # Docker production environment
├── Dockerfile             # Docker image build
├── package.json           # Project dependencies
├── tsconfig.json          # TypeScript configuration
├── nest-cli.json          # NestJS CLI configuration
└── README.md              # Project documentation
```

## 🤝 Contributing

We welcome all forms of contributions! Please follow these steps:

1. **Fork** the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Create a **Pull Request**

### Development Guidelines

- Follow existing code style
- Write tests for new features
- Update relevant documentation
- Ensure all tests pass
- Follow Conventional Commits specification

### Issue Reporting

Use GitHub Issues to report problems, please include:

- Detailed problem description
- Reproduction steps
- Expected behavior
- Actual behavior
- Environment information

## 📄 License

This project is licensed under the UNLICENSED license.

## 📞 Support

For questions or suggestions, please contact us through:

- Create a [GitHub Issue](https://github.com/MixGeeker/UnameERP/issues)
- Send email to project maintainers

---

**UName ERP** - Making Enterprise Management Simpler and More Efficient!
