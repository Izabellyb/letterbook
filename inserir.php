<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

include "conexao.php";

$data = file_get_contents("php://input");
$input = json_decode($data, true);

$titulo = $input['titulo'] ?? '';
$autor = $input['autor'] ?? '';
$resenha = $input['resenha'] ?? '';
$genero = $input['genero'] ?? '';

if ($titulo && $autor && $resenha && $genero) {
    $sql = $pdo->prepare("INSERT INTO livros (titulo, autor, resenha, genero) VALUES (?, ?, ?, ?)");
    $ok = $sql->execute([$titulo, $autor, $resenha, $genero]);
    echo json_encode(["sucesso" => $ok]);
} else {
    echo json_encode(["erro" => "Campos incompletos."]);
}
?>