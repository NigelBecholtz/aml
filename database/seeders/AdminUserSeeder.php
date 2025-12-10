<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admin = User::firstOrCreate(
            ['email' => 'admin@immosurance.net'],
            [
                'name' => 'Admin User',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
                'is_admin' => true,
            ]
        );

        // Update existing user to admin if it exists but isn't admin
        if ($admin && !$admin->is_admin) {
            $admin->is_admin = true;
            $admin->save();
        }

        $this->command->info('Admin user created/updated:');
        $this->command->info('Email: admin@immosurance.net');
        $this->command->info('Password: password');
    }
}
