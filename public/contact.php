<?php

header("Access-Control-Allow-Origin: *"); // allow requests from your React app
header("Content-Type: application/json");

if($_SERVER["REQUEST_METHOD"] == "POST"){
    $data = json_decode(file_get_contents("php://input"), true);

    $name = $data['name'];
    $email = $data['email'];
    $phone = $data['phone'];
    $nationality = $data['nationality'];
    $message = $data['message'];

    $to = "ametnepal@gmail.com";
    $subject = "Message From $name";
    $body = "Name: $name\nEmail: $email\Phone: $phone\nNationality: $nationality\nMessage:\n$message";
    $headers = "From: contact@ametstudy.com\r\n";

    if(mail($to, $subject, $body, $headers)){
        echo "Message sent successfully!";
    } else {
        echo "Failed to send message.";
    }
}
?>
