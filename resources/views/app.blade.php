    <!DOCTYPE html>
    <html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <link rel="icon" type="image/x-icon" href="{{ asset('mora-logo.svg') }}">

            <title>{{ config('app.name', 'Mora') }}</title>

            <!-- Fonts -->
            <link rel="preconnect" href="https://fonts.bunny.net">
            <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />

            @viteReactRefresh
            @vite('resources/js/app.jsx')
            @inertiaHead
        </head>

        <body class="bg-gray-950">
            @inertia
        </body>

    </html>
