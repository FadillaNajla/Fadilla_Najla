<?php

header("Access-Control-Allow-Origin: *");

include "koneksi.php";

$id = $_GET['id'];
$status = $_GET['status'];

mysqli_query(
    $koneksi,
    "UPDATE reservasi
     SET status='$status'
     WHERE id='$id'"
);

echo "OK";

?>