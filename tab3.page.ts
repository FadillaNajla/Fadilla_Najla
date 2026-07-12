import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-tab3',
  templateUrl: './tab3.page.html',
  styleUrls: ['./tab3.page.scss'],
  standalone: false
})
export class Tab3Page {

  username = '';
  password = '';

  isLogin = false;

  reservasi: any[] = [];

  totalBooking = 0;
  totalPending = 0;
  totalSelesai = 0;

  apiUrl = 'http://localhost/palung';

  constructor(private http: HttpClient) {}

  login() {

    this.http.post<any>(
      this.apiUrl + '/login.php',
      {
        username: this.username,
        password: this.password
      }
    ).subscribe({

      next: (res) => {

        if (res.success) {

          this.isLogin = true;

          this.loadData();

        } else {

          alert('Username atau Password Salah');

        }

      },

      error: () => {

        alert('Gagal koneksi ke server');

      }

    });

  }

  loadData() {

    this.http.get<any[]>(
      this.apiUrl + '/get_reservasi.php'
    ).subscribe({

      next: (res) => {

        this.reservasi = res;

        this.totalBooking = res.length;

        this.totalPending =
          res.filter(
            x => x.status === 'Pending'
          ).length;

        this.totalSelesai =
          res.filter(
            x => x.status === 'Selesai'
          ).length;

      }

    });

  }

  ubahStatus(item: any) {

    const statusBaru =
      item.status === 'Pending'
      ? 'Selesai'
      : 'Pending';

    this.http.get(
      this.apiUrl +
      '/update_status.php?id=' +
      item.id +
      '&status=' +
      statusBaru
    ).subscribe(() => {

      this.loadData();

    });

  }

  hapus(item: any) {

    if (!confirm('Hapus data ini?')) {
      return;
    }

    this.http.get(
      this.apiUrl +
      '/hapus_reservasi.php?id=' +
      item.id
    ).subscribe(() => {

      this.loadData();

    });

  }

  logout() {

    this.isLogin = false;

    this.username = '';
    this.password = '';

  }

}