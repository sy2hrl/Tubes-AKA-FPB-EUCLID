<?php

use App\Services\Benchmark;
use Illuminate\Contracts\Console\Kernel;

require __DIR__.'/../vendor/autoload.php';

$app = require __DIR__.'/../bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();
$result = $app->make(Benchmark::class)->run([1, 10, 100, 1000, 5000, 10000], 7);
$directory = storage_path('app/benchmark');

if (!is_dir($directory)) {
    mkdir($directory, 0755, true);
}

file_put_contents($directory.'/pengukuran.json', json_encode($result, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE).PHP_EOL);
$file = fopen($directory.'/pengukuran.csv', 'w');
fputcsv($file, ['jumlah_pasangan', 'iteratif_ms', 'rekursif_ms', 'hasil_sama', 'pengulangan', 'batch'], escape: '');

foreach ($result['rows'] as $row) {
    fputcsv($file, [$row['size'], $row['iterative_ms'], $row['recursive_ms'], $row['equal_results'] ? 'true' : 'false', $result['meta']['repetitions'], $row['batch']], escape: '');
}

fclose($file);
echo 'Hasil disimpan di '.$directory.PHP_EOL;
