<?php

namespace App\Http\Controllers;

use App\Services\Benchmark;
use App\Services\Euclid;
use App\Services\PatientDataset;
use DateTimeImmutable;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

final class ExperimentController extends Controller
{
    public function patients(PatientDataset $dataset): JsonResponse
    {
        return response()->json(['patients' => $dataset->all()]);
    }

    public function schedule(Request $request, PatientDataset $dataset): JsonResponse
    {
        $patients = array_column($dataset->all(), null, 'id');
        $input = $request->validate([
            'patient_a' => ['required', Rule::in(array_keys($patients))],
            'patient_b' => ['required', 'different:patient_a', Rule::in(array_keys($patients))],
            'interval_a' => ['required', 'integer', 'between:1,365'],
            'interval_b' => ['required', 'integer', 'between:1,365'],
            'method' => ['required', Rule::in(['iterative', 'recursive'])],
            'baseline' => ['required', 'date_format:Y-m-d', 'after_or_equal:2000-01-01', 'before_or_equal:2100-12-31'],
        ]);
        $a = (int) $input['interval_a'];
        $b = (int) $input['interval_b'];
        $gcd = Euclid::{$input['method']}($a, $b);
        $lcm = intdiv($a, $gcd) * $b;
        $baseline = new DateTimeImmutable($input['baseline']);
        $dates = [];

        for ($visit = 1; $visit <= 3; $visit++) {
            $dates[] = $baseline->modify('+'.($visit * $lcm).' days')->format('Y-m-d');
        }

        return response()->json([
            'gcd' => $gcd,
            'lcm' => $lcm,
            'method' => $input['method'],
            'baseline' => $input['baseline'],
            'intervals' => [$a, $b],
            'dates' => $dates,
            'trace' => Euclid::trace($a, $b),
            'patients' => [$patients[$input['patient_a']], $patients[$input['patient_b']]],
        ]);
    }

    public function benchmark(Request $request, Benchmark $benchmark): JsonResponse
    {
        $input = $request->validate([
            'sizes' => ['required', 'array', 'min:2', 'max:12'],
            'sizes.*' => ['required', 'integer', 'between:1,10000', 'distinct'],
            'repetitions' => ['required', 'integer', 'between:3,21'],
        ]);

        return response()->json($benchmark->run($input['sizes'], (int) $input['repetitions']));
    }
}
