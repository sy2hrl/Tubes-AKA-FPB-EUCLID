<?php

namespace App\Services;

use RuntimeException;

final class PatientDataset
{
    public function all(): array
    {
        $file = fopen(base_path('../data/healthcare_sample.csv'), 'r');

        if ($file === false) {
            throw new RuntimeException('Dataset pasien tidak dapat dibaca.');
        }

        $headers = fgetcsv($file, escape: '');
        $patients = [];
        $intervals = [6, 8, 10, 12, 14, 15, 18, 21, 24, 28, 30];

        while (($row = fgetcsv($file, escape: '')) !== false) {
            if (count($row) !== count($headers)) {
                continue;
            }

            $record = array_combine($headers, $row);
            $index = count($patients);
            $patients[] = [
                'id' => sprintf('P%03d', $index + 1),
                'name' => $record['Name'],
                'age' => (int) $record['Age'],
                'gender' => $record['Gender'],
                'condition' => $record['Medical Condition'],
                'admission_date' => $record['Date of Admission'],
                'discharge_date' => $record['Discharge Date'],
                'interval_days' => $intervals[$index % count($intervals)],
                'source_row' => $index + 2,
            ];
        }

        fclose($file);

        return $patients;
    }

    public function pairs(int $size): array
    {
        $patients = $this->all();
        $count = count($patients);
        $pairs = [];

        for ($index = 0; $index < $size; $index++) {
            $pairs[] = [
                $patients[$index % $count]['interval_days'],
                $patients[($index + 1) % $count]['interval_days'],
            ];
        }

        return $pairs;
    }
}
