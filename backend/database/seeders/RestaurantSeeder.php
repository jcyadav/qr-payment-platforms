<?php

namespace Database\Seeders;

use App\Models\Restaurant;
use App\Models\Branch;
use Illuminate\Database\Seeder;

class RestaurantSeeder extends Seeder
{
    public function run(): void
    {
        $restaurant = Restaurant::create([
            'name' => 'Star Coffee',
            'address' => 'Delhi',
            'status' => 1
        ]);

        Branch::create([
            'restaurant_id' => $restaurant->id,
            'name' => 'Connaught Place',
            'address' => 'Delhi',
            'status' => 1
        ]);

        Branch::create([
            'restaurant_id' => $restaurant->id,
            'name' => 'Karol Bagh',
            'address' => 'Delhi',
            'status' => 1
        ]);
    }
}