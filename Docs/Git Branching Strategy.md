# Git Branching Strategy for Paperless-AI

This document outlines the comprehensive branching strategy for the paperless-ai project to ensure organized development, stable releases, and efficient collaboration.

## Main Branches

### `main`
- **Purpose**: Production-ready code, always stable and deployable
- **Protection**: Highly protected, no direct commits
- **Deployment**: Source for production releases

### `dev`
- **Purpose**: Integration branch for development where features are merged before going to main
- **Protection**: Protected, requires PR reviews
- **Usage**: Daily development integration point

### `prod`
- **Purpose**: Production deployment branch (mirrors main but used for production releases)
- **Usage**: Specific production environment deployments
- **Sync**: Should always reflect the current production state

## Feature & Bug Branches

These are temporary branches created for specific work and should be deleted after completion.

### Feature Branches
- **Naming**: `feature/feature-name` or `feat/feature-name`
- **Purpose**: Developing new features
- **Base**: Created from `dev`
- **Examples**:
  - `feature/document-upload`
  - `feature/user-authentication`
  - `feat/advanced-search`

### Bug Fix Branches
- **Naming**: `bugfix/bug-description` or `fix/bug-description`
- **Purpose**: Fixing non-critical bugs
- **Base**: Created from `dev`
- **Examples**:
  - `bugfix/fix-auth-issue`
  - `fix/document-parsing-error`

### Hotfix Branches
- **Naming**: `hotfix/critical-fix`
- **Purpose**: Urgent production fixes that can't wait for the next release
- **Base**: Created from `main`
- **Examples**:
  - `hotfix/critical-security-fix`
  - `hotfix/data-loss-prevention`

### Other Branch Types
- **Chore**: `chore/task-description` - Maintenance tasks
- **Docs**: `docs/documentation-update` - Documentation updates
- **Test**: `test/test-improvement` - Testing improvements

## Recommended Workflow

### For New Features

1. **Create feature branch from dev**:
```bash
git checkout dev
git pull origin dev
git checkout -b feature/document-upload
```

2. **Work on your feature and commit changes**:
```bash
git add .
git commit -m "feat: add document upload functionality"
```

3. **Push feature branch**:
```bash
git push -u origin feature/document-upload
```

4. **Create Pull Request**: `feature/document-upload` → `dev`
5. **After review and approval, merge to dev**
6. **Delete feature branch**:
```bash
git branch -d feature/document-upload
git push origin --delete feature/document-upload
```

### Alternative: Direct Merge Workflow (for solo development)

If you're working solo and want to merge directly without creating a PR:

```bash
# Switch to dev branch
git checkout dev

# Merge the feature branch
git merge feature/setup-project-structure

# Push to remote
git push origin dev

# Delete the feature branch (cleanup)
git branch -d feature/setup-project-structure
git push origin --delete feature/setup-project-structure
```

### For Bug Fixes

1. **Create bug branch from dev** (or `main` if it's a hotfix):
```bash
git checkout dev
git pull origin dev
git checkout -b bugfix/fix-auth-issue
```

2. **Fix the bug and commit changes**:
```bash
git add .
git commit -m "fix: resolve authentication timeout issue"
```

3. **Push and create Pull Request**: `bugfix/fix-auth-issue` → `dev`
4. **After testing and approval, merge to dev**
5. **Delete bug branch**

### For Releases

1. **When dev is stable, create Pull Request**: `dev` → `main`
2. **Perform thorough testing and code review**
3. **Merge to main after approval**
4. **Tag the release**:
```bash
git checkout main
git pull origin main
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```
5. **Deploy from main to prod**

### For Hotfixes

1. **Create hotfix branch from main**:
```bash
git checkout main
git pull origin main
git checkout -b hotfix/critical-security-fix
```

2. **Fix the issue quickly and commit**:
```bash
git add .
git commit -m "hotfix: patch critical security vulnerability"
```

3. **Merge to both main AND dev**:
```bash
# Merge to main
git checkout main
git merge hotfix/critical-security-fix

# Merge to dev
git checkout dev
git merge hotfix/critical-security-fix
```

4. **Deploy immediately**
5. **Delete hotfix branch**

## Branch Protection Rules

To maintain code quality and prevent accidental changes, implement these protection rules:

### For `main` branch:
- ✅ Require pull request reviews (minimum 1 reviewer)
- ✅ No direct pushes allowed
- ✅ No force pushes allowed
- ✅ No branch deletions allowed
- ❌ Enforce admins (disabled for flexibility)
- ❌ Dismiss stale reviews (disabled)

### For `dev` branch:
- ✅ Pull requests required (0 reviewers minimum for solo development)
- ✅ No direct pushes allowed
- ✅ No force pushes allowed
- ✅ No branch deletions allowed
- ❌ Enforce admins (disabled for flexibility)

## Setting Up Branch Protection with GitHub CLI

You can set up branch protection rules using the GitHub CLI. Here are the commands used for this repository:

### Protect `main` branch:
```bash
gh api repos/sanketughadmathe/paperless-ai/branches/main/protection -X PUT --input - << 'EOF'
{
  "required_status_checks": null,
  "enforce_admins": false,
  "required_pull_request_reviews": {
    "required_approving_review_count": 1,
    "dismiss_stale_reviews": false,
    "require_code_owner_reviews": false
  },
  "restrictions": null,
  "allow_force_pushes": false,
  "allow_deletions": false
}
EOF
```

### Protect `dev` branch:
```bash
gh api repos/sanketughadmathe/paperless-ai/branches/dev/protection -X PUT --input - << 'EOF'
{
  "required_status_checks": null,
  "enforce_admins": false,
  "required_pull_request_reviews": {
    "required_approving_review_count": 0,
    "dismiss_stale_reviews": false,
    "require_code_owner_reviews": false
  },
  "restrictions": null,
  "allow_force_pushes": false,
  "allow_deletions": false
}
EOF
```

### Protection Rules Explanation:
- **required_status_checks**: `null` - No CI/CD checks required (can be added later)
- **enforce_admins**: `false` - Admins can bypass protection rules if needed
- **required_approving_review_count**:
  - `main`: 1 reviewer required
  - `dev`: 0 reviewers (for solo development, can be increased for team work)
- **dismiss_stale_reviews**: `false` - Reviews remain valid after new commits
- **require_code_owner_reviews**: `false` - No specific code owner approval required
- **allow_force_pushes**: `false` - Prevents force pushes that could rewrite history
- **allow_deletions**: `false` - Prevents accidental branch deletion

## Naming Conventions

Follow these consistent naming patterns for branches:

| Branch Type | Pattern | Examples |
|-------------|---------|----------|
| Feature | `feature/description` | `feature/add-document-search` |
| Bug Fix | `bugfix/description` | `bugfix/fix-login-timeout` |
| Hotfix | `hotfix/description` | `hotfix/security-patch` |
| Chore | `chore/description` | `chore/update-dependencies` |
| Documentation | `docs/description` | `docs/api-documentation` |
| Testing | `test/description` | `test/unit-test-coverage` |

## Commit Message Convention

Use conventional commit format for better tracking:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types**: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `hotfix`

**Examples**:
- `feat(auth): add JWT token authentication`
- `fix(upload): resolve file size validation issue`
- `docs(readme): update installation instructions`
- `hotfix(security): patch XSS vulnerability`

## Best Practices

1. **Keep branches small and focused** - One feature/fix per branch
2. **Regular updates** - Sync with base branch frequently
3. **Descriptive names** - Branch names should clearly indicate purpose
4. **Clean history** - Use meaningful commit messages
5. **Delete merged branches** - Keep repository clean
6. **Test before merging** - Ensure all tests pass
7. **Code review** - Always require peer review
8. **Documentation** - Update docs with new features

## Emergency Procedures

### Critical Production Issue
1. Create hotfix branch from `main`
2. Fix the issue with minimal changes
3. Test the fix thoroughly
4. Merge to `main` and `dev` simultaneously
5. Deploy immediately
6. Create post-mortem documentation

### Rollback Procedure
1. Identify the last known good commit/tag
2. Create rollback branch from that point
3. Deploy the rollback
4. Investigate and fix the issue in a separate branch
5. Redeploy when ready

This branching strategy ensures organized development, maintains code quality, and provides clear pathways for both regular development and emergency fixes.
