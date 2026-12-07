# Sign-in and Create-account Screens

## Goal
Provide clear, separate screens for existing users to sign in and new users to create an account.

## Work
- Keep the existing authentication form behavior and styles.
- Add a dedicated `/signup` route that opens directly in create-account mode.
- Connect the sign-in and create-account screens with clear navigation links.
- Preserve password recovery, existing redirects, and current profile-data handling.

## Technical details
- Reuse the current `Login` page and existing design tokens; do not add a new authentication service or profile table.
- Keep `/login` as the sign-in route and allow the root route's existing sign-in view to continue working.
