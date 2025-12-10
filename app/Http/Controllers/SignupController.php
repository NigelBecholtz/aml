<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class SignupController extends Controller
{
    /**
     * Show the signup form
     */
    public function index()
    {
        return view('signup.index');
    }

    /**
     * Show the summary page
     */
    public function summary(Request $request)
    {
        // HTML version uses sessionStorage, so just serve the Blade view
        // The JavaScript will handle loading data from sessionStorage
        return view('signup.summary');
    }

    /**
     * Process the signup (before Stripe)
     * This would typically create the user account and prepare for Stripe checkout
     */
    public function process(Request $request)
    {
        // Validate the request
        $validated = $request->validate([
            'firstName' => 'required|string|max:255',
            'lastName' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email',
            'identificationToken' => 'required|string|max:255',
            'country' => 'required|string|max:255',
            'phoneCode' => 'required|string|max:10',
            'phone' => 'required|string|max:20',
            'password' => 'required|string|min:8',
            'commercialName' => 'required|string|max:255',
            'fiscalName' => 'required|string|max:255',
            'defaultAMLLanguage' => 'required|string|max:255',
            'subscriptionPrice' => 'required|numeric',
            'subscriptionPeriod' => 'required|string',
        ]);

        // TODO: Create user account
        // TODO: Create business entity
        // TODO: Create Stripe checkout session
        // TODO: Store signup data in session or database

        // For now, redirect to success page
        // In production, this would redirect to Stripe checkout
        return redirect()->route('signup.success', [
            'email' => $validated['email'],
            'userName' => $validated['firstName'] . ' ' . $validated['lastName'],
        ]);
    }

    /**
     * Show the success page
     */
    public function success(Request $request)
    {
        // HTML version uses sessionStorage, so just serve the Blade view
        // The JavaScript will handle loading data from sessionStorage
        return view('signup.success');
    }
}

