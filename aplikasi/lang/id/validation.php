<?php

return [
    'required' => ':attribute wajib diisi.',
    'integer' => ':attribute harus berupa bilangan bulat.',
    'array' => ':attribute harus berupa daftar.',
    'distinct' => 'Setiap ukuran masukan harus berbeda.',
    'in' => ':attribute tidak valid.',
    'different' => 'Kedua pasien harus berbeda.',
    'date_format' => ':attribute harus berupa tanggal yang valid dengan format YYYY-MM-DD.',
    'after_or_equal' => ':attribute minimal :date.',
    'before_or_equal' => ':attribute maksimal :date.',
    'between' => ['numeric' => ':attribute harus antara :min dan :max.'],
    'min' => ['array' => ':attribute minimal berisi :min ukuran.'],
    'max' => ['array' => ':attribute maksimal berisi :max ukuran.'],
    'attributes' => [
        'patient_a' => 'Pasien pertama',
        'patient_b' => 'Pasien kedua',
        'interval_a' => 'Interval pertama',
        'interval_b' => 'Interval kedua',
        'baseline' => 'Tanggal acuan',
        'method' => 'Metode algoritma',
        'sizes' => 'Daftar ukuran masukan',
        'sizes.*' => 'Ukuran masukan',
        'repetitions' => 'Jumlah pengulangan',
    ],
];
