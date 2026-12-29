<?php
use PHPMailer\PHPMailer\PHPMailer;
header('Content-Type: application/json');
header('Cache-Control: no-store');
function out($code, $msg) { http_response_code($code); echo json_encode(['message' => $msg]); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, 'Method not allowed');
$origin = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
if (!$origin || $origin !== preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '')) out(403, 'Request refused');
if (!empty($_POST['website'])) out(200, 'Thank you.'); // honeypot

$get = fn($k, $max) => mb_substr(trim(is_string($_POST[$k] ?? null) ? $_POST[$k] : ''), 0, $max);
$line = fn($v) => preg_replace('/[\r\n]+/', ' ', $v);
$name = $line($get('name', 100)); $email = $get('email', 150);
$company = $line($get('company', 150)); $phone = $line($get('phone', 30));
$message = $get('message', 4000);
$country = $line($get('country', 80));
$types = ['sales' => 'sales@mega.tc', 'general' => 'support@mega.tc', 'vendor' => 'purchase@mega.tc'];
$type = $get('type', 10); if (!isset($types[$type])) $type = 'sales';
if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || empty($_POST['consent']))
  out(422, 'Please fill in your name, a valid email, your requirement and the consent box.');

// Limit: 5 messages per hour per visitor
$file = sys_get_temp_dir() . '/mega_' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
$hits = array_filter(explode(',', @file_get_contents($file) ?: ''), fn($t) => (int)$t > time() - 3600);
if (count($hits) >= 5) out(429, 'Too many messages. Please try again later or call us.');
$hits[] = time(); file_put_contents($file, implode(',', $hits), LOCK_EX);

// Docker mounts the config at /run; cPanel keeps it in the home folder
$path = '/run/mega-mail-config.php';
if (!is_file($path) && preg_match('#^(/home\d*/[^/]+)#', __DIR__, $m)) $path = $m[1] . '/mega-mail-config.php';
if (!is_file($path)) { error_log('contact form: config file missing'); out(500, 'Could not send. Please email sales@mega.tc.'); }
$cfg = require $path;
foreach (['Exception', 'PHPMailer', 'SMTP'] as $f) require __DIR__ . "/phpmailer/$f.php";
try {
  $mail = new PHPMailer(true);
  $mail->isSMTP(); $mail->Host = $cfg['host']; $mail->Port = 465; $mail->SMTPSecure = 'ssl';
  $mail->SMTPAuth = true; $mail->Username = $cfg['user']; $mail->Password = $cfg['pass'];
  $mail->CharSet = 'UTF-8';
  $mail->setFrom($cfg['user'], 'MEGA website'); $mail->addAddress($cfg['test_to'] ?? $types[$type]); $mail->addReplyTo($email, $name);
  $mail->Subject = ucfirst($type) . " enquiry from $name";
  $mail->Body = "Name: $name\nEmail: $email\nCompany: $company\nCountry: $country\nPhone: $phone\n\n$message";
  $mail->send();
} catch (\Exception $e) {
  error_log('contact form: ' . $e->getMessage()); out(502, 'Could not send. Please email sales@mega.tc.');
}
out(200, 'Thank you. Your enquiry has been sent.');
