<?php

use App\Http\Controllers\ExperimentController;
use Illuminate\Support\Facades\Route;

Route::get('/patients', [ExperimentController::class, 'patients']);
Route::post('/schedule', [ExperimentController::class, 'schedule']);
Route::post('/benchmark', [ExperimentController::class, 'benchmark']);
