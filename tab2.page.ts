import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-tab2',
  templateUrl: './tab2.page.html',
  styleUrls: ['./tab2.page.scss'],
  standalone: false
})
export class Tab2Page {

  nama = '';
  no_hp = '';
  tanggal = '';
  jam = '';
  jumlah_orang = '';
  meja = '';
  catatan = '';

  selectedMenu: any = '';
  jumlah = 1;

  menuList = [
    
    { id: 1, kategori: 'Makanan', nama_menu: 'Ayam Cabe Garam + Nasi', harga: 40000 },
    { id: 2, kategori: 'Makanan', nama_menu: 'Japanese Bulgogi Fried Rice', harga: 35000 },
    { id: 3, kategori: 'Makanan', nama_menu: 'Paket Berdua Ikan / Ayam', harga: 65000 },
    { id: 4, kategori: 'Makanan', nama_menu: 'Meeting Package', harga: 55000 },
    { id: 5, kategori: 'Makanan', nama_menu: 'Family Package', harga: 800000 },
    { id: 6, kategori: 'Makanan', nama_menu: 'Paket Berdua', harga: 65000 },
    { id: 7, kategori: 'Makanan', nama_menu: 'Pasta Aglio Olio', harga: 20000 },
    { id: 8, kategori: 'Makanan', nama_menu: 'Vila Ferrano Saus Padang', harga: 100000 },
    { id: 9, kategori: 'Makanan', nama_menu: 'Salmon & Beef Wellington', harga: 30000 },
    { id: 10, kategori: 'Makanan', nama_menu: 'Bebek Mandi Rempah', harga: 35000 },
    { id: 11, kategori: 'Makanan', nama_menu: 'Tomyam Seafood', harga: 25000 },
    { id: 12, kategori: 'Makanan', nama_menu: 'Nasi Goreng Palung', harga: 25000 },
    { id: 13, kategori: 'Makanan', nama_menu: 'Ayam Bakar Tulang Lunak', harga: 40000 },
    { id: 14, kategori: 'Makanan', nama_menu: 'Chicken Steak Grill', harga: 35000 },

    { id: 15, kategori: 'Minuman', nama_menu: 'Kopi Susu', harga: 17000 },
    { id: 16, kategori: 'Minuman', nama_menu: 'Cappuccino', harga: 20000 },
    { id: 17, kategori: 'Minuman', nama_menu: 'Kopi Palung', harga: 25000 },
    { id: 18, kategori: 'Minuman', nama_menu: 'Manggo Juice', harga: 20000 },
    { id: 19, kategori: 'Minuman', nama_menu: 'Jeruk', harga: 15000 },
    { id: 20, kategori: 'Minuman', nama_menu: 'Alpukat', harga: 18000 },
    { id: 21, kategori: 'Makanan', nama_menu: 'Kentang Goreng', harga: 15000 },
    { id: 22, kategori: 'Makanan', nama_menu: 'Chicken Katsu', harga: 25000 },
    { id: 23, kategori: 'Makanan', nama_menu: 'Sandwich', harga: 30000 }

  ];

  pesanan: any[] = [];

  totalHarga = 0;

constructor(private http: HttpClient) {}

  tambahMenu() {

    const menu = this.menuList.find(
      x => x.id == this.selectedMenu
    );

    if (!menu) {
      alert('Pilih menu terlebih dahulu');
      return;
    }

    const subtotal =
      Number(menu.harga) * Number(this.jumlah);

    this.pesanan.push({
      nama_menu: menu.nama_menu,
      kategori: menu.kategori,
      harga: menu.harga,
      jumlah: this.jumlah,
      subtotal: subtotal
    });

    this.hitungTotal();

    this.selectedMenu = '';
    this.jumlah = 1;
  }

  hitungTotal() {

    this.totalHarga = 0;

    this.pesanan.forEach(item => {
      this.totalHarga += Number(item.subtotal);
    });

  }

  hapusMenu(index: number) {

    this.pesanan.splice(index, 1);

    this.hitungTotal();

  }

  simpan() {

  if (
    this.nama === '' ||
    this.no_hp === '' ||
    this.tanggal === '' ||
    this.jam === ''
  ) {
    alert('Lengkapi data reservasi terlebih dahulu');
    return;
  }

  const dataBaru = {
    nama: this.nama,
    no_hp: this.no_hp,
    tanggal: this.tanggal,
    jam: this.jam,
    jumlah_orang: this.jumlah_orang,
    meja: this.meja,
    catatan: this.catatan,
    pesanan: this.pesanan,
    total_harga: this.totalHarga
  };

  console.log('DATA YANG DIKIRIM');
  console.log(dataBaru);

  this.http.post(
    'http://localhost/palung/simpan_reservasi.php',
    dataBaru
  ).subscribe({

    next: (res: any) => {

      alert('Reservasi Berhasil Disimpan');

      this.nama = '';
      this.no_hp = '';
      this.tanggal = '';
      this.jam = '';
      this.jumlah_orang = '';
      this.meja = '';
      this.catatan = '';

      this.selectedMenu = '';
      this.jumlah = 1;

      this.pesanan = [];
      this.totalHarga = 0;

    },

    error: () => {

      alert('Gagal menyimpan ke database');

    }

  });

}

}