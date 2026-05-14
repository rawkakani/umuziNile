# Contributing to F.R.A.M.E

Guidelines for contributing to this low-code web framework.

## Setup

1. Clone the repository:
   ```
   git clone <repo-url> && cd repo
   ```
2. Clone the std libraries (required dependency):
   ```
   git clone https://github.com/codebenderhq/std ../std
   ```
3. Create a `.env` file:
   ```
   env=dev
   ```
4. Start the development server:
   ```
   deno task start
   ```

## Conventions

- Use Deno's built-in formatter and linter before committing changes.
- Keep pull requests focused on a single feature or fix.
