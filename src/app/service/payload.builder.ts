import { Injectable } from "@angular/core";
import { FormGroup } from "@angular/forms";

interface inter {
    name: string,
    email: string,
    city: string,
    state: string
}

@Injectable({
    providedIn: 'root'
})

export class payload {
    constructor() {

    }
    builder(formValue: any): inter {
        return {
            name: formValue?.personal.name,
            email: formValue?.personal.email,
            city: formValue?.adress.city,
            state: formValue?.adress.state
        }
    }
}