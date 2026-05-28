import { inject, Injectable } from "@angular/core";
import { ApiService } from "../service/api.service";
@Injectable({
    providedIn: "root"
})
export class renderHtmlusertable {
    commser = inject(ApiService)
    createHtmltable() {

        let row: any[] = []

        this.commser.usershtml.forEach((user) => {

            row.push(
                `<tr>
                        <td style=" border:1px solid #ddd; padding:12px; "> ${user.name} </td>
                        <td style=" border:1px solid #ddd; padding:12px; "> ${user.email} </td>
                        <td style=" border:1px solid #ddd; padding:12px; "> ${user.mobile} </td>
                </tr>`);
        })

        console.log(row);

        return `
            <table style=" width:100%; border-collapse:collapse; font-family:Arial,sans-serif; ">
                <tr>
                    <th style=" border:1px solid #ddd; padding:12px; background:#007bff; color:white; "> Name </th>
                    <th style=" border:1px solid #ddd; padding:12px; background:#007bff; color:white; "> Email </th>
                    <th style=" border:1px solid #ddd; padding:12px; background:#007bff; color:white; "> Mobile </th>
                </tr>
                ${row.join('')}
            </table>`

    }

}