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

$username = $data->username;
$password = md5($data->password);

$query = mysqli_query(
    $koneksi,
    "SELECT * FROM admin
     WHERE username='$username'
     AND password='$password'"
);

if(mysqli_num_rows($query) > 0){

    echo json_encode([
        "success" => true
    ]);

}else{

    echo json_encode([
        "success" => false
    ]);

}

?>