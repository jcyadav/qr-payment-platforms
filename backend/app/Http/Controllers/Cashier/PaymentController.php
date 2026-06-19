<?php

namespace App\Http\Controllers\Cashier;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use App\Models\PaymentSession;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Carbon\Carbon;

class PaymentController extends Controller
{
    /**
     * Generate new payment session
     */
    public function generate(Request $request)
    {
        $request->validate([
            'branch_id' => 'required|exists:branches,id',
            'amount' => 'required|numeric|min:1',
            'reference' => 'nullable|string|max:255'
        ]);

        $session = PaymentSession::create([
            'session_id' => Str::uuid(),
            'branch_id' => $request->branch_id,
            'cashier_id' => 1, // temporary
            'amount' => $request->amount,
            'reference' => $request->reference,
            'status' => 'pending',
            'expiry_time' => Carbon::now()->addMinutes(10)
        ]);

        return response()->json([
            'success' => true,
            'message' => 'QR Generated Successfully',
            'data' => [
                'session_id' => $session->session_id,
                'amount' => $session->amount,
                'reference' => $session->reference,
                'status' => $session->status,
                'expiry_time' => $session->expiry_time,
                'payment_url' => url('/pay/' . $session->session_id)
            ]
        ]);
    }

    /**
     * View transaction details
     */
    public function show($sessionId)
    {
        $payment = PaymentSession::where('session_id', $sessionId)
            ->with('branch')
            ->firstOrFail();

        return response()->json($payment);
    }

    /**
     * Start new transaction
     */
    public function newTransaction()
    {
        return response()->json([
            'success' => true,
            'message' => 'Ready for new transaction'
        ]);
    }
}