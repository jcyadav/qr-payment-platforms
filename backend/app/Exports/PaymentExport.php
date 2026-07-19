<?php

namespace App\Exports;

use App\Models\PaymentSession;
use Maatwebsite\Excel\Concerns\FromCollection;

class PaymentExport implements FromCollection
{
    public function collection()
    {
        return PaymentSession::with('branch')->get();
    }
}