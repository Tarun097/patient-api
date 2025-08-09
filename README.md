# Patient API

> **Companion API for [Terraform Patient Provider](https://github.com/Tarun097/terraform-provider-patient)**  
> This API serves as the backend service for learning custom Terraform provider development.

A simple REST API for managing patient records, built with Node.js and Express. This API serves as the **backend service** for demonstrating custom Terraform provider development.

## 🎯 Purpose

This API is specifically designed to work with the [Terraform Patient Provider](https://github.com/Tarun097/terraform-provider-patient) as a learning example for:

- **Custom Terraform Provider Development**
- **REST API Integration with Terraform**
- **CRUD Operations via Infrastructure as Code**
- **Provider Testing and Development Workflow**

## 🏗️ Architecture

```
┌─────────────────────┐    HTTP/REST    ┌─────────────────────┐
│ Terraform Provider  │◄──────────────► │   Patient API       │
│ (Go Binary)         │                 │   (Node.js/Express) │
└─────────────────────┘                 └─────────────────────┘
         │                                        │
         │                                        │
    ┌────▼────┐                              ┌────▼─────┐
    │ HCL     │                              │ In-Memory│
    │ Config  │                              │ Storage  │
    └─────────┘                              └──────────┘
```

### Repository Structure
```
# Two separate GitHub repositories:
terraform-provider-patient/     # https://github.com/Tarun097/terraform-provider-patient
├── main.go                    # Provider implementation
├── examples/basic-usage/      # Terraform configurations
└── README.md                  # Provider documentation

patient-api/                   # This repository
├── index.js                   # API server
├── package.json               # Dependencies
└── README.md                  # API documentation (this file)
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm
- Git

### Complete Setup (API + Terraform Provider)

```bash
# 1. Clone both repositories
git clone https://github.com/Tarun097/terraform-provider-patient.git
git clone https://github.com/Tarun097/patient-api.git

# 2. Setup and start the API
cd patient-api
npm install
npm start

# 3. In another terminal, build and test the provider
cd terraform-provider-patient
make build
make plan
```

### API Only Setup

```bash
# Clone this repository
git clone https://github.com/Tarun097/patient-api.git
cd patient-api

# Install dependencies
npm install

# Start the server
npm start
```

The API will be available at `http://localhost:3000`

### Verify Installation

```bash
# Check if the API is running
curl http://localhost:3000/patients

# Should return sample data like:
# [{"id":1,"name":"John Doe","age":30,"address":"123 Main St"}...]
```

**Alternative: Use Postman**
1. Import `patient-api.postman_collection.json` into Postman
2. Run the "GET /patients" request
3. Should return the same sample data

## 📚 API Documentation

### Base URL
```
http://localhost:3000
```

### Endpoints

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| `GET` | `/patients` | List all patients | None | Array of patients |
| `GET` | `/patients/:id` | Get patient by ID | None | Patient object |
| `POST` | `/patients` | Create new patient | Patient object | Created patient with ID |
| `PUT` | `/patients/:id` | Update patient | Patient object | Updated patient |
| `DELETE` | `/patients/:id` | Delete patient | None | 204 No Content |

### Patient Object Schema

```json
{
  "id": 1,
  "name": "John Doe",
  "age": 30,
  "address": "123 Main Street"
}
```

### Example API Calls

#### Create a Patient
```bash
curl -X POST http://localhost:3000/patients \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "age": 30,
    "address": "123 Main Street"
  }'
```

#### Get All Patients
```bash
curl http://localhost:3000/patients
```

#### Get Patient by ID
```bash
curl http://localhost:3000/patients/1
```

#### Update Patient
```bash
curl -X PUT http://localhost:3000/patients/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "age": 31,
    "address": "456 Oak Avenue"
  }'
```

#### Delete Patient
```bash
curl -X DELETE http://localhost:3000/patients/1
```

## 🔧 Integration with Terraform Provider

This API is designed to work seamlessly with the [Terraform Patient Provider](https://github.com/Tarun097/terraform-provider-patient). Here's how they work together:

### Prerequisites
```bash
# Clone both repositories
git clone https://github.com/Tarun097/terraform-provider-patient.git
git clone https://github.com/Tarun097/patient-api.git
```

### 1. Start the API
```bash
cd patient-api
npm install
npm start
```

### 2. Use with Terraform
```hcl
# Configure the provider to use this API
provider "patient" {
  endpoint = "http://localhost:3000"
}

# Create a patient resource
resource "patient_resource" "example" {
  name    = "Jane Doe"
  age     = 28
  address = "789 Pine Street"
}
```

### 3. Terraform Operations
```bash
# Navigate to the provider examples directory
cd terraform-provider-patient/examples/basic-usage

# Plan changes
TF_CLI_CONFIG_FILE=.terraformrc terraform plan

# Apply changes (creates patient via API)
TF_CLI_CONFIG_FILE=.terraformrc terraform apply

# Verify in API
curl http://localhost:3000/patients
```

**Note**: The Terraform provider includes a Makefile for convenience:
```bash
# From terraform-provider-patient directory
make plan    # Runs the above terraform plan command
make apply   # Runs the above terraform apply command
```

## 📁 Project Structure

```
patient-api/
├── index.js                          # Main API server
├── package.json                      # Node.js dependencies
├── package-lock.json                 # Dependency lock file
├── node_modules/                     # Installed packages
├── patient-api.postman_collection.json  # Postman collection with all API endpoints
└── README.md                         # This file
```

### Key Files

- **`index.js`** - Express.js server with all API endpoints
- **`patient-api.postman_collection.json`** - Complete Postman collection for testing all endpoints
- **`package.json`** - Dependencies (express, cors)

## 🧪 Testing

### Manual Testing with cURL

Test all endpoints using the examples in the API Documentation section above.

### Postman Collection

A complete Postman collection (`patient-api.postman_collection.json`) is included for interactive API testing.

#### What's Included
The collection contains pre-configured requests for all API endpoints:
- ✅ **GET /patients** - List all patients
- ✅ **GET /patients/:id** - Get specific patient
- ✅ **POST /patients** - Create new patient
- ✅ **PUT /patients/:id** - Update existing patient
- ✅ **DELETE /patients/:id** - Delete patient

#### How to Use

1. **Import Collection**:
   - Open Postman
   - Click "Import" button
   - Select `patient-api.postman_collection.json`
   - Collection will appear in your workspace

2. **Set Base URL** (if needed):
   - The collection is pre-configured for `http://localhost:3000`
   - If your API runs on a different port, update the base URL

3. **Test Workflow**:
   ```
   1. Start API: npm start
   2. Run "GET /patients" → Should return sample data
   3. Run "POST /patients" → Creates new patient
   4. Run "GET /patients" → Verify patient was created
   5. Run "PUT /patients/:id" → Update the patient
   6. Run "DELETE /patients/:id" → Remove the patient
   ```

#### Sample Requests Included

**Create Patient Request Body**:
```json
{
  "name": "Alice Johnson",
  "age": 32,
  "address": "789 Elm Street"
}
```

**Update Patient Request Body**:
```json
{
  "name": "Alice Johnson-Smith",
  "age": 33,
  "address": "789 Elm Street, Apt 2B"
}
```

#### Benefits
- **No manual setup** - All requests pre-configured
- **Example data** - Sample request bodies included
- **Quick testing** - Test all endpoints with one click
- **Documentation** - Each request includes descriptions
- **Environment ready** - Works with default API setup

### Testing with Terraform Provider

1. Start the API: `npm start`
2. Navigate to the provider examples: `cd terraform-provider-patient/examples/basic-usage`
3. Run provider tests: `TF_CLI_CONFIG_FILE=.terraformrc terraform plan`

## 🔄 Development Workflow

### For API Development
```bash
# Make changes to index.js
# Restart the server
npm start

# Test changes (choose one method)
curl http://localhost:3000/patients           # Command line
# OR use Postman collection for interactive testing
```

### For Terraform Provider Development
```bash
# Start API (in one terminal)
cd patient-api
npm start

# Test provider (in another terminal) - Option 1: Direct commands
cd terraform-provider-patient/examples/basic-usage
TF_CLI_CONFIG_FILE=.terraformrc terraform plan
TF_CLI_CONFIG_FILE=.terraformrc terraform apply

# Test provider (in another terminal) - Option 2: Using Makefile
cd terraform-provider-patient
make plan    # Equivalent to the above commands
make apply   # Equivalent to the above commands
```

## 🗃️ Data Storage

**Important**: This API uses **in-memory storage** for simplicity. Data is lost when the server restarts.

- ✅ **Good for**: Development, testing, learning
- ❌ **Not suitable for**: Production use

### Sample Data

The API starts with some sample patients:

```json
[
  {
    "id": 1,
    "name": "John Doe",
    "age": 30,
    "address": "123 Main St"
  },
  {
    "id": 2,
    "name": "Jane Smith",
    "age": 25,
    "address": "456 Oak Ave"
  }
]
```

## 🚨 Important Notes

### Development Only
This API is designed for **development and learning purposes only**:

- No authentication/authorization
- No data validation
- No persistence (in-memory storage)
- No error handling for edge cases
- No rate limiting
- No HTTPS/SSL

### Port Configuration
The API runs on port `3000` by default. Make sure this port is available or modify the port in `index.js`.

### CORS
CORS is enabled for all origins to facilitate development and testing.

## 🔗 Related Projects

- **[Terraform Patient Provider](https://github.com/Tarun097/terraform-provider-patient)** - Custom Terraform provider that uses this API
- **[Provider Examples](https://github.com/Tarun097/terraform-provider-patient/tree/main/examples)** - Example Terraform configurations

## 🤝 Contributing

This is a learning project. Feel free to:

1. Add more endpoints (doctors, appointments, etc.)
2. Improve error handling
3. Add data validation
4. Add persistence (database)
5. Add authentication

## 📝 License

This project is for educational purposes. Use freely for learning and development.

## 🆘 Troubleshooting

### API Won't Start
```bash
# Check if port 3000 is in use
lsof -i :3000

# Kill process using port 3000
kill -9 <PID>

# Start API again
npm start
```

### Terraform Provider Can't Connect
```bash
# Verify API is running
curl http://localhost:3000/patients

# Check API logs for errors
# (Look at terminal where npm start is running)
```

### Empty Response from API
```bash
# API returns sample data initially (not empty)
curl http://localhost:3000/patients
# Expected: [{"id":1,"name":"John Doe",...}]

# If you get [], the API might have been reset
# Create a patient to test functionality
curl -X POST http://localhost:3000/patients \
  -H "Content-Type: application/json" \
  -d '{"name": "Test", "age": 25, "address": "Test St"}'
```

### Postman Collection Issues
```bash
# If Postman requests fail:
1. Verify API is running: curl http://localhost:3000/patients
2. Check Postman base URL is set to: http://localhost:3000
3. Ensure Content-Type header is set for POST/PUT requests
4. Re-import the collection if requests are missing
```

## 📞 Support

This is a learning project. For questions about:
- **API functionality**: Check the code in `index.js`
- **Terraform integration**: See the [provider documentation](https://github.com/Tarun097/terraform-provider-patient/blob/main/README.md)
- **General Terraform**: Visit [Terraform documentation](https://www.terraform.io/docs)
