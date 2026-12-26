# Security and responsible disclosure

CyberShield SA is an educational toolkit with local-only text processing. It does not determine the safety of a website or replace professional incident response.

## Supported version

Security fixes are intended for the current main branch and latest release. This early project has no guaranteed response SLA.

## Reporting a vulnerability

Use GitHub's private vulnerability reporting if enabled for this repository. Otherwise open a public issue describing only the general problem, without a working exploit, personal information, credentials, or live malicious URLs; ask the maintainer to coordinate a private disclosure channel.

Please provide affected file/version, expected and actual behavior, and safe reproduction steps using reserved domains and synthetic data. Do not test against real users or third-party infrastructure. Do not access, collect, or disclose other people's data.

## Threat model and limitations

- Inputs are parsed and displayed as text, never inserted as executable HTML or opened automatically.
- The application intentionally makes no network requests to user-provided URLs; the CSP blocks script-initiated connections.
- The URL inspector uses a browser-standard parser and flags selected lexical indicators only.
- Message inspection matches limited vocabulary and can miss unfamiliar attacks or flag innocuous messages.
- Password practice is not an entropy estimator or password breach database. Real passwords should never be used.
- Static hosting and browser extensions are outside the application's control.
