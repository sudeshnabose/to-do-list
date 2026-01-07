import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {MatIconModule} from '@angular/material/icon'

@Component({
  selector: 'app-home-page',
  imports: [ReactiveFormsModule, CommonModule, MatIconModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  data = signal<{ task: string; description: string; dueDate: string; checkbox: boolean }[]>([]);
  taskInput = new FormControl('');
  descriptionInput = new FormControl('');
  dueDateInput = new FormControl('');
  checkboxInput = new FormControl(false);
  checkbox = signal<boolean>(false);
  isChecked = signal<boolean>(false);
  toggleCheckbox(index: number) {
    this.data.update(data => {
      const newData = [...data];
      newData[index].checkbox = !newData[index].checkbox;
      if (newData[index].checkbox) {
        this.isChecked.set(true);
      } else {
        this.isChecked.set(false);
      }
      return newData;
    });
  }
  addTask() {
    const task = this.taskInput.value;
    const description = this.descriptionInput.value;
    const dueDate = this.dueDateInput.value;
    const checkbox = this.checkboxInput.value;
    if (task) {
      this.data.set([...this.data(), { task, description: description ?? '', dueDate: dueDate ?? '', checkbox: checkbox ?? false }]);
    }
    this.taskInput.reset();
    this.descriptionInput.reset();
    this.dueDateInput.reset();
    this.checkboxInput.reset();
  } 
}
