<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use Illuminate\Http\Request;

class BranchController extends Controller
{
    /**
     * Display a listing of branches.
     */
    public function index()
    {
        return Branch::with('restaurant')
            ->latest()
            ->get();
    }

    /**
     * Store a newly created branch.
     */
    public function store(Request $request)
    {
        $request->validate([
            'restaurant_id' => 'required|exists:restaurants,id',
            'name' => 'required|string|max:255',
            'address' => 'nullable|string',
            'status' => 'required|boolean'
        ]);

        $branch = Branch::create([
            'restaurant_id' => $request->restaurant_id,
            'name' => $request->name,
            'address' => $request->address,
            'status' => $request->status
        ]);

        return response()->json([
            'message' => 'Branch Created Successfully',
            'data' => $branch
        ], 201);
    }

    /**
     * Display the specified branch.
     */
    public function show(Branch $branch)
    {
        return $branch->load('restaurant');
    }

    /**
     * Update the specified branch.
     */
    public function update(Request $request, Branch $branch)
    {
        $request->validate([
            'restaurant_id' => 'required|exists:restaurants,id',
            'name' => 'required|string|max:255',
            'address' => 'nullable|string',
            'status' => 'required|boolean'
        ]);

        $branch->update([
            'restaurant_id' => $request->restaurant_id,
            'name' => $request->name,
            'address' => $request->address,
            'status' => $request->status
        ]);

        return response()->json([
            'message' => 'Branch Updated Successfully',
            'data' => $branch
        ]);
    }

    /**
     * Remove the specified branch.
     */
    public function destroy(Branch $branch)
    {
        $branch->delete();

        return response()->json([
            'message' => 'Branch Deleted Successfully'
        ]);
    }
}