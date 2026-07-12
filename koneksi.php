<?php

$koneksi = mysqli_connect(
    "localhost",
    "root",
    "",
    "db_cafe"
);

if (!$koneksi) {
    die("Koneksi Gagal");
}

?>