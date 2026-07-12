<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

include "koneksi.php";

$data = json_decode(file_get_contents("php://input"));

$sql = "INSERT INTO reservasi
(
nama,
no_hp,
tanggal,
jam,
jumlah_orang,
meja,
catatan,
total_harga
)
VALUES
(
'$data->nama',
'$data->no_hp',
'$data->tanggal',
'$data->jam',
'$data->jumlah_orang',
'$data->meja',
'$data->catatan',
'$data->total_harga'
)";

if(mysqli_query($koneksi,$sql)){

    echo json_encode([
        "success" => true
    ]);

}else{

    echo json_encode([
        "success" => false,
        "error" => mysqli_error($koneksi)
    ]);

}
?>