<?php

namespace App\Services;

final class Euclid
{
    public static function iterative(int $a, int $b): int
    {
        while ($b !== 0) {
            $remainder = $a % $b;
            $a = $b;
            $b = $remainder;
        }

        return abs($a);
    }

    public static function recursive(int $a, int $b): int
    {
        return $b === 0 ? abs($a) : self::recursive($b, $a % $b);
    }

    public static function trace(int $a, int $b): array
    {
        $steps = [];

        while ($b !== 0) {
            $steps[] = ['a' => $a, 'b' => $b, 'remainder' => $a % $b];
            [$a, $b] = [$b, $a % $b];
        }

        return $steps;
    }
}
