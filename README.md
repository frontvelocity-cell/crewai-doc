# CrewAI Documentation Automation Tests

This project contains Playwright automation tests for the CrewAI documentation website (https://docs.crewai.com/).

## Project Structure

```
crewai-docs-automation/
├── package.json                 # Project dependencies and scripts
├── playwright.config.js         # Playwright configuration
├── tests/                       # Test files
│   ├── homepage.spec.js         # Homepage functionality tests
│   ├── introduction.spec.js     # Introduction page tests
│   ├── enterprise.spec.js       # Enterprise/AMP features tests
│   ├── search-and-navigation.spec.js  # Search and navigation tests
│   └── assistant-and-feedback.spec.js # Assistant panel and feedback tests
└── README.md                    # This file
```

## Features Tested

### Homepage Tests (`homepage.spec.js`)
- Page loading and title verification
- Main navigation elements visibility
- Search functionality
- Dark mode toggle
- Social media links
- Assistant panel
- Get Started navigation

### Introduction Page Tests (`introduction.spec.js`)
- Page navigation and loading
- Sidebar navigation
- Expandable navigation sections
- Core concept page navigation
- Tools section navigation
- Page actions (copy, more actions)
- Feedback buttons
- Next page navigation

### Enterprise Page Tests (`enterprise.spec.js`)
- AMP navigation section
- Enterprise features display
- Security and compliance features
- Integration options (Google, Microsoft, etc.)
- Deployment section
- Enterprise trial links

### Search and Navigation Tests (`search-and-navigation.spec.js`)
- Search functionality and keyboard shortcuts
- Main documentation section navigation
- Mobile navigation menu
- Localization features
- Breadcrumb navigation
- Accessibility features (skip to main content)
- External link verification

### Assistant and Feedback Tests (`assistant-and-feedback.spec.js`)
- Assistant panel interaction
- Mobile assistant functionality
- Attachment features
- Feedback buttons (thumbs up/down)
- Conversation flow
- Keyboard navigation
- Input validation

## Best Practices Implemented

### ✅ Element Visibility Checks
- All interactive elements are checked for visibility before interaction
- Uses `expect(element).toBeVisible()` with appropriate timeouts

### ✅ Increased Timeouts
- Navigation timeout: 60 seconds
- Action timeout: 30 seconds
- Assertion timeout: 15 seconds
- Custom waits for specific scenarios

### ✅ Robust Selectors
- Uses semantic selectors (role-based) when possible
- Falls back to label-based selectors
- Implements multiple selector strategies for reliability

### ✅ Strategic Waits
- `waitForLoadState('networkidle')` for page navigation
- `waitForTimeout()` for UI transitions
- `waitForSelector()` for element appearance

## Installation

1. **Clone or create the project directory:**
   ```bash
   mkdir crewai-docs-automation
   cd crewai-docs-automation
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npm run install:browsers
   ```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests with UI mode (interactive)
```bash
npm run test:ui
```

### Run specific test file
```bash
npx playwright test tests/homepage.spec.js
```

### Run tests in debug mode
```bash
npm run test:debug
```

### View test report
```bash
npm run report
```

## Configuration

### Browsers Tested
- Chromium (Desktop)
- Firefox (Desktop)
- WebKit/Safari (Desktop)
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

### Test Settings
- **Base URL:** https://docs.crewai.com
- **Parallel execution:** Enabled
- **Retries:** 2 retries on CI, 0 locally
- **Screenshots:** On failure only
- **Videos:** On failure only
- **Traces:** On first retry

## Test Data and Environment

### Target URL
- Primary: https://docs.crewai.com/
- Introduction: https://docs.crewai.com/en/introduction
- Enterprise: https://docs.crewai.com/en/enterprise/introduction

### Key Elements Tested
- Navigation buttons and links
- Search functionality
- Assistant panel
- Feedback mechanisms
- Mobile responsive features
- Accessibility features

## Troubleshooting

### Common Issues

1. **Tests timing out:**
   - Check internet connection
   - Verify website is accessible
   - Increase timeouts if needed

2. **Element not found:**
   - Website structure may have changed
   - Update selectors in test files
   - Check if elements are conditionally displayed

3. **Mobile tests failing:**
   - Ensure mobile viewport is properly set
   - Check if mobile-specific elements exist

### Debug Tips

1. **Use headed mode to see what's happening:**
   ```bash
   npm run test:headed
   ```

2. **Use debug mode to step through tests:**
   ```bash
   npm run test:debug
   ```

3. **Check screenshots and videos in test-results folder**

4. **Use console.log for debugging:**
   ```javascript
   console.log('Current URL:', page.url());
   ```

## Contributing

1. **Adding new tests:**
   - Create new `.spec.js` files in the `tests/` directory
   - Follow existing naming conventions
   - Include proper test descriptions

2. **Updating selectors:**
   - Use semantic selectors when possible
   - Add fallback selectors for reliability
   - Test across different browsers

3. **Best practices to follow:**
   - Always check element visibility before interaction
   - Use appropriate waits and timeouts
   - Include both positive and negative test cases
   - Add meaningful assertions

## CI/CD Integration

This test suite is ready for CI/CD integration. The configuration includes:
- JSON and JUnit reporters for CI systems
- Retry logic for flaky tests
- Optimized settings for CI environments
- Screenshot and video capture on failures

### Example GitHub Actions integration:
```yaml
- name: Install dependencies
  run: npm ci
- name: Install Playwright browsers
  run: npx playwright install --with-deps
- name: Run Playwright tests
  run: npm test
```

## License

MIT License - feel free to use and modify as needed.