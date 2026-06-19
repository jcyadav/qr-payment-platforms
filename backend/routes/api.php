<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\RestaurantController;
use App\Http\Controllers\Admin\BranchController;
use App\Http\Controllers\Cashier\PaymentController;
use App\Http\Controllers\Customer\PayController;

Route::apiResource('restaurants', RestaurantController::class);

Route::apiResource('branches', BranchController::class);

Route::post('/generate-payment', [PaymentController::class,'generate']);

Route::get('/transaction/{sessionId}',
    [PaymentController::class,'show']);

Route::get('/pay/{sessionId}',
    [PayController::class,'pay']);

Route::post('/pay-success/{sessionId}',
    [PayController::class,'success']);