<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Restaurant;
use Illuminate\Http\Request;

class RestaurantController extends Controller
{
    public function index()
    {
        return Restaurant::latest()->get();
    }

    public function store(Request $request)
    {
        $restaurant = Restaurant::create($request->all());

        return response()->json([
            'message'=>'Restaurant Created',
            'data'=>$restaurant
        ]);
    }

    public function show(Restaurant $restaurant)
    {
        return $restaurant;
    }

    public function update(Request $request, Restaurant $restaurant)
    {
        $restaurant->update($request->all());

        return response()->json([
            'message'=>'Restaurant Updated'
        ]);
    }

    public function destroy(Restaurant $restaurant)
    {
        $restaurant->delete();

        return response()->json([
            'message'=>'Restaurant Deleted'
        ]);
    }
}