<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Get the raw POST data
$input = file_get_contents('php://input');
$data = json_decode($input, true);

// Validate required fields
$required_fields = ['firstName', 'lastName', 'email', 'countryCode', 'phone', 'country', 'studyDestination'];
$errors = [];

foreach ($required_fields as $field) {
    if (empty($data[$field])) {
        $errors[] = ucfirst($field) . ' is required';
    }
}

// Validate email format
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Invalid email format';
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Validation failed', 'errors' => $errors]);
    exit;
}

// Sanitize inputs
$firstName = htmlspecialchars(trim($data['firstName']));
$lastName = htmlspecialchars(trim($data['lastName']));
$email = filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL);
$countryCode = htmlspecialchars(trim($data['countryCode']));
$phone = htmlspecialchars(trim($data['phone']));
$country = htmlspecialchars(trim($data['country']));
$studyDestination = htmlspecialchars(trim($data['studyDestination']));
$consultationPurpose = isset($data['consultationPurpose']) ? htmlspecialchars(trim($data['consultationPurpose'])) : '';

// Email configuration
$to = "ametstudy@gmail.com"; // Replace with your actual email
$subject = "New Consultation Booking Request - AMET Nepal";

// Email headers
$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= "From: AMET Nepal <contact@ametnepal.com>" . "\r\n";
$headers .= "Reply-To: " . $email . "\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Email body (HTML format)
$emailBody = "
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #bc232b; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background-color: #f9f9f9; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #555; }
        .value { color: #333; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #777; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h1>New Consultation Request</h1>
        </div>
        <div class='content'>
            <p>A new user has submitted their details for a consultation booking:</p>
            
            <div class='field'>
                <div class='label'>Name:</div>
                <div class='value'>$firstName $lastName</div>
            </div>
            
            <div class='field'>
                <div class='label'>Email:</div>
                <div class='value'>$email</div>
            </div>
            
            <div class='field'>
                <div class='label'>Phone:</div>
                <div class='value'>$countryCode $phone</div>
            </div>
            
            <div class='field'>
                <div class='label'>Current Country:</div>
                <div class='value'>$country</div>
            </div>
            
            <div class='field'>
                <div class='label'>Preferred Study Destination:</div>
                <div class='value'>$studyDestination</div>
            </div>
";

if (!empty($consultationPurpose)) {
    $emailBody .= "
            <div class='field'>
                <div class='label'>Consultation Purpose:</div>
                <div class='value'>$consultationPurpose</div>
            </div>
    ";
}

$emailBody .= "
            <div class='field'>
                <div class='label'>Submission Date:</div>
                <div class='value'>" . date('F j, Y, g:i a') . "</div>
            </div>
            
            <div class='field'>
                <div class='label'>User IP:</div>
                <div class='value'>" . $_SERVER['REMOTE_ADDR'] . "</div>
            </div>
        </div>
        
        <div class='footer'>
            <p>This email was sent from the AMET Nepal consultation booking form.</p>
            <p>Please follow up with the client within 24 hours.</p>
        </div>
    </div>
</body>
</html>
";

// Send email
$mailSent = mail($to, $subject, $emailBody, $headers);

// Send confirmation email to user
if ($mailSent) {
    $userSubject = "Thank you for your consultation request - AMET Nepal";
    
    $userHeaders = "MIME-Version: 1.0" . "\r\n";
    $userHeaders .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $userHeaders .= "From: AMET Nepal <contact@ametstudy.com>" . "\r\n";
    $userHeaders .= "Reply-To: ametstudy@gmail.com" . "\r\n";
    
    $userEmailBody = "
    <!DOCTYPE html>
    <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background-color: #bc232b; color: white; padding: 20px; text-align: center; }
                .content { padding: 20px; background-color: #f9f9f9; }
                .cta-button { display: inline-block; background-color: #bc232b; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold; }
                .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #777; }
                .info-box { background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; }
            </style>
        </head>
        <body>
            <div class='container'>
                <div class='header'>
                    <h1>Thank You for Your Interest!</h1>
                </div>
                <div class='content'>
                    <p>Dear $firstName,</p>
                    
                    <p>Thank you for submitting your consultation request with AMET Nepal. We have received your information and one of our education consultants will contact you shortly.</p>
                    
                    <div class='info-box'>
                        <h3>What Happens Next?</h3>
                        <ol>
                            <li>Our team will review your information</li>
                            <li>You can now schedule your consultation time using the calendar</li>
                            <li>Our consultant will call you at your selected time</li>
                        </ol>
                    </div>
                    
                    <p><strong>Need Immediate Assistance?</strong><br>
                    Call us at: +977-9855053942 or +977-1-4580660<br>
                    Email: nepal@amet.com.au</p>
                    
                    <p>Best regards,<br>
                    <strong>AMET Nepal Team</strong><br>
                    AMET Education & Migration</p>
                </div>
                
                <div class='footer'>
                    <p>AMET Nepal | AMET Education & Migration</p>
                    <p>This email was sent to $email. Please do not reply to this automated message.</p>
                </div>
            </div>
        </body>
    </html>
    ";
    
    // Send confirmation email to user
    mail($email, $userSubject, $userEmailBody, $userHeaders);
}

// Save to database (optional - uncomment and configure if needed)
/*
try {
    $pdo = new PDO('mysql:host=localhost;dbname=your_database', 'username', 'password');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $stmt = $pdo->prepare("INSERT INTO consultation_requests 
        (first_name, last_name, email, phone, country, study_destination, consultation_purpose, ip_address, submitted_at) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())");
    
    $stmt->execute([
        $firstName, 
        $lastName, 
        $email, 
        $phone, 
        $country, 
        $studyDestination, 
        $consultationPurpose,
        $_SERVER['REMOTE_ADDR']
    ]);
} catch(PDOException $e) {
    // Log error but don't fail the request
    error_log("Database error: " . $e->getMessage());
}
*/

// Return response
if ($mailSent) {
    echo json_encode([
        'success' => true, 
        'message' => 'Form submitted successfully. You can now schedule your consultation.'
    ]);
} else {
    error_log("Email sending failed for: $email");
    echo json_encode([
        'success' => false, 
        'message' => 'There was an error submitting your form. Please try again or contact us directly.'
    ]);
}
?>