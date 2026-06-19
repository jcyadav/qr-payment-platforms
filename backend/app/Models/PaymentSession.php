<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class PaymentSession extends Model
{
    use HasFactory;

    protected $fillable = [
        'session_id',
        'branch_id',
        'cashier_id',
        'amount',
        'reference',
        'status',
        'expiry_time'
    ];

    protected $casts = [
        'expiry_time' => 'datetime'
    ];

    public function branch()
    {
        return $this->belongsTo(Branch::class);
    }

    public function cashier()
    {
        return $this->belongsTo(User::class, 'cashier_id');
    }
}