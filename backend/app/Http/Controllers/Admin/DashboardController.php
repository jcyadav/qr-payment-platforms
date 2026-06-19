<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Restaurant;
use App\Models\Branch;
use App\Models\PaymentSession;

class DashboardController extends Controller
{
    public function index()
    {
        return response()->json([
            'total_transactions' => PaymentSession::count(),
            'paid_transactions' => PaymentSession::where('status','paid')->count(),
            'pending_transactions' => PaymentSession::where('status','pending')->count(),
            'restaurants' => Restaurant::count(),
            'branches' => Branch::count()
        ]);
    }
}