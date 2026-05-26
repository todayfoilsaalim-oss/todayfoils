<html>
    <body>
        <from method="post" action="<?php echo $_SERVER['PHP_SELF']; ?>">
        Email: <input name="email" type="text" /><br/><br/>
        Message: <input name="email" type="text" /><br/><br/>
        Message:<br/>
        <textarea name="message" rows="15" cols="40"></textarea><br/><br/>
        <inout name="esubmit" type="submit" />
        <from>
</body>
</html>



<?php
if(isset($_POST['esubmit'])){
   $to = "aalimsiddiqui2019@gmail.com";
$name = $_POST['name'];
$mobile = $_POST['mobile'];
$message = $_POST['message'];
$form = $_POST['email'];
$hearders = "From : $form";


mail($to , $subject, $message, $hearders);

echo "mail Sent."; 
}
$to = "aalimsiddiqui2019@gmail.com";
$subject = "Test mail";
$message = "Hello This is a simple email message";
$form = "mohdaalim884@gmail.com";
$hearders = "From : $form";


mail($to , $subject, $message, $hearders);

echo "mail Sent.";



?>