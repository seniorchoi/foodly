# API Configuration Guide

The iOS app's API endpoint is configured in `APIService.swift`.

## Current Configuration

**Base URL:** `https://6111049af4e3.ngrok-free.app/api`

This is pointing to your ngrok tunnel.

## How to Switch Between Environments

### Option 1: Localhost (Simulator Only)
Edit `Services/APIService.swift`:
```swift
private let baseURL = "http://localhost:5000/api"
```

**Remove the ngrok header:**
```swift
private init() {
    let configuration = URLSessionConfiguration.default
    configuration.timeoutIntervalForRequest = 30
    configuration.timeoutIntervalForResource = 60
    // Remove or comment out the ngrok header
    // configuration.httpAdditionalHeaders = [
    //     "ngrok-skip-browser-warning": "true"
    // ]
    self.session = URLSession(configuration: configuration)
}
```

### Option 2: ngrok Tunnel (Simulator & Real Device)
Edit `Services/APIService.swift`:
```swift
private let baseURL = "https://YOUR_NGROK_URL.ngrok-free.app/api"
```

**Keep the ngrok header:**
```swift
private init() {
    let configuration = URLSessionConfiguration.default
    configuration.timeoutIntervalForRequest = 30
    configuration.timeoutIntervalForResource = 60
    // Required for ngrok to bypass browser warning
    configuration.httpAdditionalHeaders = [
        "ngrok-skip-browser-warning": "true"
    ]
    self.session = URLSession(configuration: configuration)
}
```

### Option 3: Production Server
Edit `Services/APIService.swift`:
```swift
private let baseURL = "https://your-production-api.com/api"
```

Remove ngrok header if not needed.

## Testing the Connection

1. **Start your backend:**
   ```bash
   cd backend
   source venv/bin/activate
   python3 app.py
   ```

2. **If using ngrok:**
   ```bash
   ngrok http 5000
   ```

3. **Update the URL in APIService.swift with your ngrok URL**

4. **Test the connection:**
   - Open the iOS app
   - Go to the Home tab
   - Pull to refresh
   - Check if it connects successfully

## Current Setup

✅ Configured for ngrok tunnel: `https://6111049af4e3.ngrok-free.app`
✅ ngrok bypass header added
✅ Backend CORS allows all origins (development mode)

## Important Notes

- **Simulator:** Can use `localhost:5000` directly
- **Real Device:** Must use ngrok or a public URL (can't reach localhost)
- **ngrok URLs change** every time you restart ngrok (unless you have a paid plan with reserved domains)
- Remember to update the URL in `APIService.swift` whenever your ngrok URL changes
