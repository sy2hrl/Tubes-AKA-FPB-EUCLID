<?php

namespace App\Services;

final class Benchmark
{
    public function __construct(private PatientDataset $dataset) {}

    public function run(array $sizes, int $repetitions): array
    {
        sort($sizes, SORT_NUMERIC);
        $rows = [];

        foreach (array_unique($sizes) as $size) {
            $pairs = $this->dataset->pairs($size);
            $batch = max(1, (int) ceil(5000 / $size));
            $samples = ['iterative' => [], 'recursive' => []];
            $checksums = [];

            foreach (['iterative', 'recursive'] as $method) {
                $this->measure($pairs, $method, $batch);
            }

            for ($trial = 0; $trial < $repetitions; $trial++) {
                $order = $trial % 2 === 0 ? ['iterative', 'recursive'] : ['recursive', 'iterative'];

                foreach ($order as $method) {
                    [$duration, $checksum] = $this->measure($pairs, $method, $batch);
                    $samples[$method][] = $duration;
                    $checksums[$method] = $checksum;
                }
            }

            $rows[] = [
                'size' => (int) $size,
                'iterative_ms' => $this->median($samples['iterative']),
                'recursive_ms' => $this->median($samples['recursive']),
                'iterative_samples_ms' => $samples['iterative'],
                'recursive_samples_ms' => $samples['recursive'],
                'batch' => $batch,
                'equal_results' => $checksums['iterative'] === $checksums['recursive'],
                'checksum' => $checksums['iterative'],
            ];
        }

        return [
            'rows' => $rows,
            'meta' => [
                'measured_at' => gmdate('c'),
                'php_version' => PHP_VERSION,
                'os' => PHP_OS_FAMILY,
                'architecture' => php_uname('m'),
                'timer' => 'hrtime(true)',
                'unit' => 'ms per N pasangan',
                'repetitions' => $repetitions,
                'statistic' => 'median',
                'dataset_records' => count($this->dataset->all()),
                'input_definition' => 'N pasangan interval; data diulang deterministik setelah 100 pasangan.',
                'operand_range' => '6–30 hari',
                'measured_scope' => 'FPB, loop batch, pembacaan pasangan, dan checksum; tanpa CSV, HTTP, KPK, atau render.',
                'complexity' => 'O(N log M); M ≤ 30 pada dataset simulasi ini.',
            ],
        ];
    }

    private function measure(array $pairs, string $method, int $batch): array
    {
        $calculate = [Euclid::class, $method];
        $checksum = 0;
        $start = hrtime(true);

        for ($round = 0; $round < $batch; $round++) {
            foreach ($pairs as [$a, $b]) {
                $checksum += $calculate($a, $b);
            }
        }

        return [(hrtime(true) - $start) / 1_000_000 / $batch, $checksum / $batch];
    }

    private function median(array $values): float
    {
        sort($values, SORT_NUMERIC);
        $middle = intdiv(count($values), 2);

        return count($values) % 2 === 1 ? $values[$middle] : ($values[$middle - 1] + $values[$middle]) / 2;
    }
}
