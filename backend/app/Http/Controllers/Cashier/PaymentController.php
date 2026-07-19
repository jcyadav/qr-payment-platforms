<?php

namespace App\Http\Controllers\Cashier;

use App\Http\Controllers\Controller;
use App\Models\PaymentSession;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Carbon\Carbon;
use App\Exports\PaymentExport;
use Maatwebsite\Excel\Facades\Excel;

class PaymentController extends Controller
{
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

            'cashier_id' => auth()->id(),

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

                'payment_url' =>
                    url('/pay/' . $session->session_id)

            ]

        ]);
    }

    public function show($sessionId)
    {
        $payment = PaymentSession::where(
            'session_id',
            $sessionId
        )
        ->with([
            'branch',
            'cashier'
        ])
        ->firstOrFail();

        return response()->json($payment);
    }

    public function report()
    {
        return PaymentSession::with([
            'branch',
            'cashier'
        ])
        ->latest()
        ->get();
    }

    public function download()
    {
        return Excel::download(
            new PaymentExport,
            'payments.xlsx'
        );
    }

    public function newTransaction()
    {
        return response()->json([
            'success' => true,
            'message' => 'Ready for new transaction'
        ]);
    }
}