Recovered portfolio starter

1. Copy these files into your existing portfolio-main folder only after making a separate backup.
2. Copy .env.example to .env and fill in your NEW secrets locally. Never upload .env.
3. Install dependencies with: npm install
4. Start locally with: npm start
5. Test: http://localhost:3000/api/health

The HTML/CSS are based on the saved portfolio files from Dec 25. script.js and server.js have been reconstructed to match the discussed contact and visitor APIs. Confirm your Google Apps Script expects {name,email,secret,visitedAt}; adjust its field names if your Apps Script uses a different contract.

Important: node_modules and .env must not be committed to GitHub. Rotate any SMTP/API key that was previously pasted into chat or committed.
