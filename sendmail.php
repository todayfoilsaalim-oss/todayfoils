<?php
/**
 * Unified contact form handler — Today Foils Pvt Ltd
 * Configure $recipient before deploying to production.
 */
header('Content-Type: text/html; charset=UTF-8');

$recipient = 'todayfoils@gmail.com';
$redirectSuccess = 'index.html?sent=1';
$redirectError = 'index.html?error=1';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo 'Method not allowed';
    exit;
}

$name    = trim($_POST['name'] ?? $_POST['fname'] ?? '');
$email   = trim($_POST['email'] ?? '');
$mobile  = trim($_POST['mobile'] ?? $_POST['phone'] ?? '');
$message = trim($_POST['message'] ?? $_POST['subject'] ?? '');

$errors = [];

if ($name === '') {
    $errors[] = 'Name is required.';
}
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'A valid email is required.';
}
if ($message === '') {
    $errors[] = 'Message is required.';
}

$referer = $_SERVER['HTTP_REFERER'] ?? 'index.html';

if (!empty($errors)) {
    header('Location: ' . $referer . (strpos($referer, '?') !== false ? '&' : '?') . 'error=validation');
    exit;
}

$safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
$safeMobile = htmlspecialchars($mobile, ENT_QUOTES, 'UTF-8');
$safeMessage = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');

$emailSubject = 'Website enquiry from ' . $safeName;
$emailBody = "<!DOCTYPE html><html><body>
<table cellpadding='10' cellspacing='0' border='1' style='border-collapse:collapse;font-family:sans-serif;'>
<tr style='background:#eeef20;'><td colspan='2'><strong>Today Foils — New Enquiry</strong></td></tr>
<tr><td><strong>Name</strong></td><td>{$safeName}</td></tr>
<tr><td><strong>Email</strong></td><td>{$safeEmail}</td></tr>
<tr><td><strong>Phone</strong></td><td>{$safeMobile}</td></tr>
<tr><td><strong>Message</strong></td><td>" . nl2br($safeMessage) . "</td></tr>
</table></body></html>";

$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-type:text/html;charset=UTF-8\r\n";
$headers .= "From: Today Foils Website <noreply@todayfoils.com>\r\n";
$headers .= "Reply-To: {$email}\r\n";

$sent = @mail($recipient, $emailSubject, $emailBody, $headers);

if ($sent) {
    header('Location: ' . $referer . (strpos($referer, '?') !== false ? '&' : '?') . 'sent=1');
} else {
    header('Location: ' . $referer . (strpos($referer, '?') !== false ? '&' : '?') . 'error=mail');
}
exit;
