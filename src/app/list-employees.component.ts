import { Component } from '@angular/core';
import { Employee } from './employee.model';

// Component for listing and managing employees
@Component({
  selector: 'app-list-employees',
  templateUrl: './list-employees.component.html',
  standalone: false,
  styleUrls: ['./list-employees.component.css']
})
export class ListEmployeesComponent {
  employees: Employee[] = [
    {
      iud: 1,
      firstname: 'John',
      lastname: 'Doe',
      doj: new Date('2020-01-15'),
      salary: 75000
    },
    {
      iud: 2,
      firstname: 'Jane',
      lastname: 'Smith',
      doj: new Date('2019-06-20'),
      salary: 85000
    },
    {
      iud: 3,
      firstname: 'Michael',
      lastname: 'Johnson',
      doj: new Date('2021-03-10'),
      salary: 65000
    },
    {
      iud: 4,
      firstname: 'Emily',
      lastname: 'Brown',
      doj: new Date('2022-09-05'),
      salary: 70000
    },
    {
      iud: 5,
      firstname: 'David',
      lastname: 'Williams',
      doj: new Date('2018-11-25'),
      salary: 95000
    }
  ];

  getSalaryColor(salary: number): string {
    if (salary >= 90000) return '#27ae60';
    if (salary >= 75000) return '#3498db';
    if (salary >= 65000) return '#f39c12';
    return '#e74c3c';
  }

  getSalaryStyle(salary: number): any {
    return {
      'color': this.getSalaryColor(salary),
      'font-weight': salary >= 80000 ? 'bold' : 'normal',
      'font-size': salary >= 90000 ? '16px' : '14px'
    };
  }

  getRowClass(employee: Employee): any {
    return {
      'high-salary': employee.salary >= 80000,
      'medium-salary': employee.salary >= 70000 && employee.salary < 80000,
      'low-salary': employee.salary < 70000,
      'senior-employee': this.getYearsOfService(employee.doj) >= 5
    };
  }

  getYearsOfService(doj: Date): number {
    const today = new Date();
    const joinDate = new Date(doj);
    return Math.floor((today.getTime() - joinDate.getTime()) / (1000 * 60 * 60 * 24 * 365));
  }

  // New employee form model
  newEmployee: Employee = {
    iud: 0,
    firstname: '',
    lastname: '',
    doj: new Date(),
    salary: 0
  };

  // Edit mode tracking
  editingEmployeeId: number | null = null;
  editingSalary: number = 0;

  // Add new employee
  addEmployee(): void {
    if (this.newEmployee.firstname && this.newEmployee.lastname && this.newEmployee.salary > 0) {
      const newId = this.employees.length > 0 
        ? Math.max(...this.employees.map(e => e.iud)) + 1 
        : 1;
      
      const employeeToAdd: Employee = {
        iud: newId,
        firstname: this.newEmployee.firstname,
        lastname: this.newEmployee.lastname,
        doj: this.newEmployee.doj,
        salary: this.newEmployee.salary
      };

      this.employees.push(employeeToAdd);
      this.resetForm();
    }
  }

  // Reset the form
  resetForm(): void {
    this.newEmployee = {
      iud: 0,
      firstname: '',
      lastname: '',
      doj: new Date(),
      salary: 0
    };
  }

  // Start editing salary
  startEditSalary(employee: Employee): void {
    this.editingEmployeeId = employee.iud;
    this.editingSalary = employee.salary;
  }

  // Save edited salary
  saveSalary(employee: Employee): void {
    if (this.editingSalary > 0) {
      employee.salary = this.editingSalary;
      this.cancelEdit();
    }
  }

  // Cancel editing
  cancelEdit(): void {
    this.editingEmployeeId = null;
    this.editingSalary = 0;
  }

  // Delete employee
  deleteEmployee(iud: number): void {
    const index = this.employees.findIndex(e => e.iud === iud);
    if (index !== -1) {
      this.employees.splice(index, 1);
    }
  }

  // Check if currently editing this employee
  isEditing(iud: number): boolean {
    return this.editingEmployeeId === iud;
  }
}
