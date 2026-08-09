# Institute Management System

A Salesforce-based Institute Management System built using Lightning Web Components (LWC), Apex, Salesforce Reports, and Dashboards.

## Project Overview

The Institute Management System helps manage student records in a centralized Salesforce application.

The application provides an interactive student management interface where users can create, view, edit, delete, search, filter, and sort student records.

## Features

- Student CRUD Operations
- Student Search
- Department Filter
- Status Filter
- Student Sorting
- Pagination
- Student Detail View
- Delete Confirmation
- Form Validation
- Loading Spinner
- Toast Notifications
- Dashboard Summary Cards
- Salesforce Reports
- Salesforce Dashboard
- Permission Set and Field-Level Security
- Apex Test Class

## Technologies Used

- Salesforce
- Lightning Web Components (LWC)
- Apex
- SOQL
- Salesforce Reports
- Salesforce Dashboards
- Salesforce Security
- VS Code
- Salesforce CLI
- Git
- GitHub

## Project Structure

```text
Institute-Management-System/
│
├── force-app/
│   └── main/
│       └── default/
│           ├── classes/
│           │   ├── StudentService.cls
│           │   ├── StudentService.cls-meta.xml
│           │   ├── StudentServiceTest.cls
│           │   └── StudentServiceTest.cls-meta.xml
│           │
│           ├── lwc/
│           │   └── studentList/
│           │       ├── studentList.html
│           │       ├── studentList.js
│           │       ├── studentList.css
│           │       └── studentList.js-meta.xml
│           │
│           └── objects/
│
├── config/
├── scripts/
├── package.json
├── sfdx-project.json
└── README.md
