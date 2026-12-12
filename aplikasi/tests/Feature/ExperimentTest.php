<?php

namespace Tests\Feature;

use App\Services\PatientDataset;
use Tests\TestCase;

final class ExperimentTest extends TestCase
{
    private function scheduleInput(): array
    {
        return ['patient_a' => 'P001', 'patient_b' => 'P002', 'interval_a' => 6, 'interval_b' => 8, 'method' => 'iterative', 'baseline' => '2026-12-13'];
    }

    public function test_patient_sample_preserves_source_name_and_has_simulated_intervals(): void
    {
        $this->getJson('/api/patients')->assertOk()->assertJsonCount(100, 'patients')
            ->assertJsonPath('patients.0.name', 'Bobby JacksOn')
            ->assertJsonPath('patients.0.interval_days', 6)
            ->assertJsonPath('patients.1.interval_days', 8)
            ->assertJsonPath('patients.99.source_row', 101);
    }

    public function test_both_schedule_methods_find_lcm_and_dates(): void
    {
        foreach (['iterative', 'recursive'] as $method) {
            $this->postJson('/api/schedule', array_replace($this->scheduleInput(), ['method' => $method]))
                ->assertOk()->assertJsonPath('gcd', 2)->assertJsonPath('lcm', 24)
                ->assertJsonPath('dates.0', '2027-01-06')->assertJsonPath('dates.1', '2027-01-30')
                ->assertJsonPath('dates.2', '2027-02-23')->assertJsonCount(3, 'trace');
        }
    }

    public function test_schedule_handles_leap_day_and_maximum_intervals(): void
    {
        $this->postJson('/api/schedule', array_replace($this->scheduleInput(), ['baseline' => '2028-02-28', 'interval_a' => 1, 'interval_b' => 1]))
            ->assertOk()->assertJsonPath('dates.0', '2028-02-29')->assertJsonPath('dates.1', '2028-03-01');
        $this->postJson('/api/schedule', array_replace($this->scheduleInput(), ['interval_a' => 364, 'interval_b' => 365]))
            ->assertOk()->assertJsonPath('gcd', 1)->assertJsonPath('lcm', 132860);
    }

    public function test_invalid_schedule_input_is_rejected(): void
    {
        foreach ([['interval_a' => 0], ['interval_b' => 366], ['interval_a' => 1.5], ['patient_b' => 'P001'], ['patient_a' => 'P999'], ['method' => 'other'], ['baseline' => '2026-02-30'], ['baseline' => '1999-01-01']] as $invalid) {
            $this->postJson('/api/schedule', array_replace($this->scheduleInput(), $invalid))->assertUnprocessable();
        }
    }

    public function test_benchmark_returns_sorted_measured_samples_and_equal_checksums(): void
    {
        $response = $this->postJson('/api/benchmark', ['sizes' => [10000, 1, 100], 'repetitions' => 3]);
        $response->assertOk()->assertJsonCount(3, 'rows')->assertJsonPath('rows.0.size', 1)
            ->assertJsonPath('rows.2.size', 10000)->assertJsonPath('meta.timer', 'hrtime(true)');

        foreach ($response->json('rows') as $row) {
            self::assertTrue($row['equal_results']);
            self::assertGreaterThan(0, $row['iterative_ms']);
            self::assertGreaterThan(0, $row['recursive_ms']);
            self::assertCount(3, $row['iterative_samples_ms']);
            $samples = $row['iterative_samples_ms'];
            sort($samples);
            self::assertEquals($samples[1], $row['iterative_ms']);
        }
    }

    public function test_benchmark_rejects_duplicate_oversized_and_invalid_inputs(): void
    {
        foreach ([[1], [1, 1], [0, 10], [1, 10001], [1.5, 10]] as $sizes) {
            $this->postJson('/api/benchmark', ['sizes' => $sizes, 'repetitions' => 3])->assertUnprocessable();
        }
        $this->postJson('/api/benchmark', ['sizes' => [1, 10], 'repetitions' => 100])->assertUnprocessable();
    }

    public function test_large_input_reuses_the_same_deterministic_sample_pairs(): void
    {
        $pairs = app(PatientDataset::class)->pairs(10001);
        self::assertSame([6, 8], $pairs[0]);
        self::assertSame($pairs[0], $pairs[100]);
        self::assertSame($pairs[0], $pairs[10000]);
    }

    public function test_main_interface_loads_without_database(): void
    {
        $this->get('/')->assertOk()->assertSee('lang="id"', false)->assertSee('/build/app.js', false);
    }
}
