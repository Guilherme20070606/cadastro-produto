import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Product } from '../product';

@Component({
  selector: 'app-product-component',
  standalone: false,
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})
export class ProductComponent {

  formGroupProduct: FormGroup;
  products: Product[] = [];

  constructor(private formBuilder: FormBuilder) {

    this.formGroupProduct = formBuilder.group({
      id: [''],
      name: ['gui'],
      description: ['oi'],
      price: ['9,99']
    });

  }

  save() {
    this.products.push(this.formGroupProduct.value);
    this.formGroupProduct.reset();
  }
}





