<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\Admin\RestaurantController;
use App\Http\Controllers\Admin\BranchController;
use App\Http\Controllers\Cashier\PaymentController;
use App\Http\Controllers\Customer\PayController;

/*
|--------------------------------------------------------------------------
| PUBLIC
|--------------------------------------------------------------------------
*/

Route::post('/login',
    [AuthController::class,'login']
);

Route::get('/pay/{sessionId}',
    [PayController::class,'pay']
);

Route::post('/pay-success/{sessionId}',
    [PayController::class,'success']
);

/*
|--------------------------------------------------------------------------
| ADMIN
|--------------------------------------------------------------------------
*/

Route::middleware([
    'auth:sanctum',
    'role:admin'
])->group(function(){

    Route::apiResource(
        'restaurants',
        RestaurantController::class
    );

    Route::apiResource(
        'branches',
        BranchController::class
    );

    Route::get(
        '/reports',
        [PaymentController::class,'report']
    );

    Route::get(
        '/reports/download',
        [PaymentController::class,'download']
    );
});

/*
|--------------------------------------------------------------------------
| CASHIER
|--------------------------------------------------------------------------
*/

Route::middleware([
    'auth:sanctum',
    'role:cashier'
])->group(function(){

    Route::post(
        '/generate-payment',
        [PaymentController::class,'generate']
    );

    Route::get(
        '/transaction/{sessionId}',
        [PaymentController::class,'show']
    );
});

/*
|--------------------------------------------------------------------------
| LOGOUT
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')
->post('/logout',
    [AuthController::class,'logout']
);