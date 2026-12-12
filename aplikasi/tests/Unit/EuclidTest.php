<?php

namespace Tests\Unit;

use App\Services\Euclid;
use PHPUnit\Framework\TestCase;

final class EuclidTest extends TestCase
{
    public function test_both_methods_match_an_independent_divisor_search(): void
    {
        for ($a = 1; $a <= 70; $a++) {
            for ($b = 1; $b <= 70; $b++) {
                $expected = 1;

                for ($divisor = 1; $divisor <= min($a, $b); $divisor++) {
                    if ($a % $divisor === 0 && $b % $divisor === 0) {
                        $expected = $divisor;
                    }
                }

                self::assertSame($expected, Euclid::iterative($a, $b));
                self::assertSame($expected, Euclid::recursive($a, $b));
            }
        }
    }

    public function test_zero_equal_and_fibonacci_operands(): void
    {
        foreach ([[0, 0, 0], [12, 0, 12], [0, 12, 12], [365, 365, 365], [832040, 514229, 1], [48, 36, 12]] as [$a, $b, $expected]) {
            self::assertSame($expected, Euclid::iterative($a, $b));
            self::assertSame($expected, Euclid::recursive($a, $b));
        }
    }
}
