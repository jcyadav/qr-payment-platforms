<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Admin
        User::create([
            'name' => 'Admin',
            'email' => 'admin@test.com',
            'password' => Hash::make('admin123'),
            'role' => 'admin',
        ]);

        // Cashier
        User::create([
            'branch_id' => 1,
            'name' => 'Cashier',
            'email' => 'cashier@test.com',
            'password' => Hash::make('cashier123'),
            'role' => 'cashier',
        ]);

        // Customer
        User::create([
            'name' => 'Customer',
            'email' => 'customer@test.com',
            'password' => Hash::make('customer123'),
            'role' => 'customer',
        ]);
    }
}