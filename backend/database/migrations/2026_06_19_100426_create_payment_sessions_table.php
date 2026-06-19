<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payment_sessions', function (Blueprint $table) {

            $table->id();

            $table->uuid('session_id')->unique();

            $table->foreignId('branch_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->unsignedBigInteger('cashier_id');

            $table->decimal('amount',10,2);

            $table->string('reference')->nullable();

            $table->enum('status',[
                'pending',
                'paid',
                'expired'
            ])->default('pending');

            $table->timestamp('expiry_time');

            $table->timestamps();

        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payment_sessions');
    }
};