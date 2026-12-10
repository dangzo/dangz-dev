---
name: worktree-prune
description: Safely remove obsolete Git worktrees and branches, clean stale metadata, and reclaim associated development resources such as Docker Compose stacks. Use when asked to clean up worktrees, identify removable worktrees, or recover resources left by deleted worktrees.
---

# Worktree prune

A worktree may own local changes, commits, running services, and persistent data. Inspect
these before removing it. Clean up owned services while their configuration still exists,
then remove the worktree, then its branch if requested.

## Identify candidates

Read repository worktree guidance and cleanup tooling. Discover actual paths, the primary
checkout, default branch, and resource configuration; do not assume a directory layout,
package manager, branch name, Docker prefix, or that every worktree owns a stack.

```bash
git worktree list --porcelain
git remote -v
git symbolic-ref --quiet refs/remotes/origin/HEAD
```

Remote HEAD can be missing or stale; confirm the default branch when necessary. Use
current remote information for merge checks and disclose when it cannot be verified.

For each candidate inspect:

- `git -C <path> status --short --untracked-files=all` for edits and untracked files.
- `git -C <path> status --short --ignored` for ignored local data or scratch work;
  inspect relevant paths without exposing secrets.
- Its branch, upstream, and commits absent from the upstream or intended merge target.
  `git log <upstream>..<branch> --oneline` and
  `git log <target>..<branch> --oneline` answer different preservation questions.
- Associated PR status when available. A closed, unmerged PR does not establish that work
  is disposable. Squash/rebase merges require checking the merged revision and resulting
  changes because ancestry alone may show commits as unmerged.
- Locks and ownership by active tasks or agents. A missing directory may be on an
  unavailable mount. Detached HEAD worktrees also require commit-preservation checks.

Merged status alone is insufficient: check edits and commits added afterward. Never remove
the primary checkout or an active task's worktree. Run removal from a surviving checkout.
An inventory request authorizes a report; a cleanup request authorizes removing verified
obsolete worktrees within its scope. Obtain explicit authorization before discarding local
work, deleting persistent data, or forcing removal of a locked worktree. Preserve candidates
whose ownership or remaining work is unclear.

## Remove in dependency order

1. Identify resources owned by the target while its configuration still exists. Inspect
   cleanup scripts for force flags, volume deletion, and branch deletion before using them;
   their effects must fit the authorized scope.
2. Stop owned services using repository tooling or verified identifiers. Docker cleanup
   applies only if the target owns a stack. Preserve persistent data unless its deletion
   is authorized.
3. Run `git worktree remove <path>`. Avoid `rm -rf` and defaulting to `--force`; investigate
   a refusal instead of bypassing it.
4. If local branch deletion is in scope, use `git branch -d <branch>` after checking the
   intended merge target. A squash merge may cause refusal, but `-D` still requires evidence
   that the work is preserved or authorization to discard it.
5. Preview stale metadata with `git worktree prune --dry-run --verbose`. Prune only after
   verifying the listed directories are truly gone rather than temporarily unavailable.
   Git's expiration period and worktree locks may intentionally retain entries.

Remote-tracking cleanup is separate: `git remote prune --dry-run <remote>` previews stale
tracking refs; `git remote prune <remote>` removes them locally. Deleting branches on the
remote requires authorization for that external action.

## Docker Compose and orphan recovery

Read the target's actual project name, Compose files, and required environment inputs from
its configuration or cleanup tooling. Do not inherit an unrelated checkout's project name
from the shell. Exact Compose labels give stronger ownership evidence than name prefixes.

```bash
docker ps -a --filter 'label=com.docker.compose.project=<project>'
docker volume ls --filter 'label=com.docker.compose.project=<project>'
docker network ls --filter 'label=com.docker.compose.project=<project>'
```

For a verified project, use its actual configuration, including additional `-f` files and
required environment inputs:

```bash
docker compose -p <project> -f <compose-file> down --remove-orphans
```

Add `--volumes` only when deleting persistent data is authorized. Check whether resources
are shared or external before deleting them. Avoid blanket Docker system or volume pruning.

If the directory is gone, inspect labels on containers, networks, and volumes, including
recorded working directories and configuration paths when available. Cross-check registered
worktrees, surviving directories, and active tasks. An absent registration or matching
basename alone does not establish abandonment or ownership. Preserve ambiguous resources.
Recover required Compose configuration before teardown; verify another checkout's files
actually describe the same stack before using them.

`git worktree prune` cleans stale Git metadata. It does not stop services, remove worktree
directories, delete branches, or reclaim Docker resources.

## Verify and report

Recheck worktrees, branches, and targeted resources. Report what was removed, what was
preserved or skipped and why, and remaining resources. Claim reclaimed space only if measured.
