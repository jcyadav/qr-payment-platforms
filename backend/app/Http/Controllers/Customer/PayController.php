<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\PaymentSession;

class PayController extends Controller
{
    public function pay($sessionId)
    {
        $payment = PaymentSession::with(
            'branch.restaurant'
        )
        ->where(
            'session_id',
            $sessionId
        )
        ->firstOrFail();

        return response()->json([

            'restaurant' =>
                $payment->branch->restaurant->name,

            'branch' =>
                $payment->branch->name,

            'amount' =>
                $payment->amount,

            'reference' =>
                $payment->reference,

            'status' =>
                $payment->status

        ]);
    }

   public function success($sessionId)
    {
        $payment = PaymentSession::where(
            'session_id',
            $sessionId
        )->firstOrFail();

        $payment->update([
            'status' => 'paid'
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Payment Successful'
        ]);
    }
}