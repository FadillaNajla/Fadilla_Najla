<?php

header("Access-Control-Allow-Origin: *");

include "koneksi.php";

$id = $_GET['id'];

mysqli_query(
    $koneksi,
    "DELETE FROM reservasi
     WHERE id='$id'"
);

echo "OK";

?>