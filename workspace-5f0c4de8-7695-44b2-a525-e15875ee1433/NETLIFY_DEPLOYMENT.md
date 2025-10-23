# Netlify Deployment Guide

This guide explains how to deploy the Indian Railways Intelligent Traffic Management System to Netlify.

## Overview

The application has been modified to work with Netlify's static hosting environment. Key changes include:

- **Static Export**: Configured Next.js to generate static HTML files
- **Real-time Features**: Modified to use simulated data instead of Socket.IO
- **Serverless Functions**: API routes work as Netlify Functions
- **Asset Optimization**: Optimized for static hosting

## Prerequisites

- Node.js 18 or higher
- Netlify account
- Git repository (optional, but recommended)

## Deployment Steps

### 1. Build the Application

```bash
# Install dependencies
npm install

# Build for production
npm run build

# This will create a .next directory with static files
```

### 2. Deploy to Netlify

#### Option A: Via Netlify CLI (Recommended)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod --dir=.next
```

#### Option B: Via Git Integration

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Connect your repository to Netlify
3. Configure the build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Node version**: `18`

#### Option C: Drag and Drop

1. Run `npm run build`
2. Drag the `.next` folder to the Netlify drop zone at [app.netlify.com/drop](https://app.netlify.com/drop)

## Configuration Files

### netlify.toml

The `netlify.toml` file contains:
- Build settings
- Redirect rules for client-side routing
- Security headers
- Cache control settings

### Environment Variables

Set these environment variables in your Netlify dashboard:

```bash
# Required for production builds
NODE_VERSION=18

# Optional: For custom domain
BASE_PATH=/your-custom-path
```

## Features Available in Static Deployment

### ✅ Working Features
- **Dashboard Overview**: Full functionality with mock data
- **Real-time Monitoring**: Simulated real-time updates
- **Track Visualization**: Interactive canvas-based network map
- **Decision Support System**: AI recommendations (simulated)
- **Scenario Analysis**: What-if analysis tools
- **Performance Dashboard**: Metrics and analytics
- **Authentication**: Mock login system

### ⚠️ Limited Features
- **Real-time Data**: Uses simulated data instead of live connections
- **Socket.IO**: Replaced with client-side simulation
- **Database**: Uses mock data instead of Prisma/SQLite

### ❌ Not Available
- **Live Railway Integration**: Requires backend services
- **Persistent Data Storage**: Mock data only
- **Multi-user Real-time Updates**: Single-user simulation

## Customization

### Adding Real Features

To add real backend features, consider:

1. **Netlify Functions**: Create serverless functions for API endpoints
2. **External APIs**: Connect to real railway data sources
3. **Database Integration**: Use Netlify's database add-ons or external services

### Example Netlify Function

Create `netlify/functions/api-trains.js`:

```javascript
exports.handler = async (event, context) => {
  try {
    // Your backend logic here
    return {
      statusCode: 200,
      body: JSON.stringify({ trains: [] })
    }
  } catch (error) {
    return { statusCode: 500, body: error.toString() }
  }
}
```

### Environment Variables for Production

```bash
# Railway API Configuration
RAILWAY_API_URL=https://api.indianrailways.gov.in
RAILWAY_API_KEY=your_api_key

# AI Service Configuration
AI_SERVICE_URL=https://ai-service.example.com
AI_SERVICE_KEY=your_ai_key

# External Database (if needed)
DATABASE_URL=your_database_url
```

## Performance Optimization

The application includes:

- **Static Generation**: Pre-built pages for fast loading
- **Image Optimization**: Unoptimized images for static export
- **Cache Control**: Proper headers for browser caching
- **Code Splitting**: Automatic code splitting by Next.js

## Security Considerations

- **No Server-side Secrets**: All sensitive data should be in environment variables
- **CORS Protection**: Properly configured for static hosting
- **Content Security Policy**: Security headers included
- **HTTPS**: Automatic SSL certificate from Netlify

## Troubleshooting

### Common Issues

1. **Build Failures**
   - Ensure Node.js 18+ is used
   - Check for missing dependencies
   - Verify TypeScript configuration

2. **Routing Issues**
   - Client-side routing works with redirects
   - Use `next/link` for navigation
   - Avoid direct file access

3. **Static Data Issues**
   - All data is mocked for demonstration
   - Real data requires backend integration

### Build Commands

```bash
# Clean build
rm -rf .next out
npm run build

# Development with static export
npm run dev

# Production build with export
npm run export
```

## Support

For deployment issues:
1. Check Netlify documentation
2. Review build logs in Netlify dashboard
3. Test locally with `npm run build`

## Next Steps

1. Deploy to Netlify using one of the methods above
2. Test all features in the deployed environment
3. Set up custom domain if needed
4. Configure analytics and monitoring
5. Consider adding real backend services as needed

---

**Note**: This deployment is optimized for demonstration purposes. For production use with real railway systems, additional backend services and security measures would be required.