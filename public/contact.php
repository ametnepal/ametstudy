<?php
    header("Access-Control-Allow-Origin: https://www.ametstudy.com");
    header("Access-Control-Allow-Methods: POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");
    header("Content-Type: application/json");

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit;
    }

    $data = json_decode(file_get_contents("php://input"), true);

    if (!$data) {
        echo json_encode(["success" => false, "message" => "Invalid data"]);
        exit;
    }

    $name = htmlspecialchars($data['name']);
    $email = htmlspecialchars($data['email']);
    $phone = htmlspecialchars($data['phone']);
    $nationality = htmlspecialchars($data['nationality']);
    $message = htmlspecialchars($data['message']);

    $to = "ametnepal@gmail.com";
    $subject = "New Contact Message";
    $body = "Name: $name\nEmail: $email\Phone: $phone\nationality: $nationality\nMessage:\n$message";
    $headers = "From: contact@ametstudy.com\r\n";

    if (mail($to, $subject, $body, $headers)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "message" => "Mail failed"]);
    }
>