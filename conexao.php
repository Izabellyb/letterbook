<?php
$localhost = "localhost";
$usuario = "root";
$senha = "";
$base = "livros";

try {
    $pdo = new PDO("mysql:host=$localhost;dbname=$base;charset=utf8", $usuario, $senha);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die(json_encode([
        "status" => "erro",
        "mensagem" => "Falha na conexão: " . $e->getMessage()
    ]));
}
?>