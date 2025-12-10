# Sentry Setup Guide

This document explains how Sentry has been configured for your Laravel + React application.

## What Was Installed

1. **Backend (Laravel)**: `sentry/sentry-laravel` package via Composer
2. **Frontend (React)**: `@sentry/react` package via npm

## Configuration Files Modified

1. **`bootstrap/app.php`**: Added comment for Sentry exception handling
2. **`resources/js/app.tsx`**: Added Sentry initialization for React frontend
3. **`config/logging.php`**: Added Sentry logging channel

## Environment Variables Required

Add these to your `.env` file:

### Laravel Backend Configuration

```env
# Sentry DSN (get this from your Sentry project settings)
SENTRY_LARAVEL_DSN=https://your-dsn@sentry.io/your-project-id

# Optional: Sentry configuration
SENTRY_RELEASE=
SENTRY_ENVIRONMENT=production
SENTRY_SAMPLE_RATE=1.0
SENTRY_TRACES_SAMPLE_RATE=0.1
SENTRY_PROFILES_SAMPLE_RATE=0.1
SENTRY_ENABLE_LOGS=false
SENTRY_SEND_DEFAULT_PII=false
```

### React Frontend Configuration

Add these to your `.env` file (they will be available as `VITE_*` variables):

```env
# Sentry DSN for frontend (can be the same as backend or different)
VITE_SENTRY_DSN=https://your-dsn@sentry.io/your-project-id

# Optional: Frontend Sentry configuration
VITE_SENTRY_ENVIRONMENT=production
VITE_SENTRY_TRACES_SAMPLE_RATE=1.0
VITE_SENTRY_REPLAYS_SESSION_SAMPLE_RATE=0.1
```

## Getting Your Sentry DSN

1. Go to your Sentry project dashboard
2. Navigate to **Settings** → **Projects** → **[Your Project]**
3. Click on **Client Keys (DSN)**
4. Copy the DSN URL
5. Add it to your `.env` file as `SENTRY_LARAVEL_DSN` and `VITE_SENTRY_DSN`

## How It Works

### Backend (Laravel)
- Sentry automatically captures exceptions and errors
- You can also send logs to Sentry using the `sentry` logging channel:
  ```php
  Log::channel('sentry')->error('Something went wrong!');
  ```

### Frontend (React)
- Sentry automatically captures JavaScript errors and unhandled promise rejections
- Session replay is enabled to help debug user interactions
- Performance monitoring is enabled with browser tracing

## Testing the Setup

### Test Backend Error Reporting

Create a test route to trigger an error:

```php
// routes/web.php
Route::get('/test-sentry', function () {
    throw new \Exception('This is a test error for Sentry!');
});
```

Visit `/test-sentry` and check your Sentry dashboard.

### Test Frontend Error Reporting

Add this to any React component:

```tsx
const testError = () => {
    throw new Error('Test frontend error');
};
```

## Using Sentry MCP Server

The Sentry MCP (Model Context Protocol) server allows you to interact with Sentry through Cursor. You can:

- Search for issues and events
- Get detailed information about errors
- Analyze issues with AI-powered root cause analysis
- View traces and performance data

To use it, you'll need to configure the Sentry MCP server in Cursor's settings with your Sentry authentication token.

## Next Steps

1. Add your Sentry DSN to `.env` file
2. Test error reporting (see above)
3. Configure alerts in your Sentry dashboard
4. Set up release tracking (optional)
5. Configure user context (optional, for better debugging)

## Additional Resources

- [Sentry Laravel Documentation](https://docs.sentry.io/platforms/php/guides/laravel/)
- [Sentry React Documentation](https://docs.sentry.io/platforms/javascript/guides/react/)
- [Sentry MCP Server](https://github.com/getsentry/sentry-mcp)

