# Photographs may be joined, and their sources are recorded

Date: 2026-12-22

## Context

The photographer developed one photograph, the owner's, and took no image from anywhere else. The owner made nine emails whose main picture was joined from several photographs, some of them found under a free licence, and asked for that way of working here.

## Decision

- **A second photograph job.** `composite` joins photographs in PhotoCraft. `develop` stays as it is, for one photograph.
- **Other photographs are allowed when the brief allows them,** from a source whose licence covers the use, with page, licence and date recorded. No part comes from an image generator.
- **A person who can be recognised needs the owner's word** that they agreed to this use, and is not altered.
- **The tool ships its own runner,** under ADR 0004: plain Node, no dependency. It drives the app's headless session and opens no window.

## Consequences

- The rule that no image is taken from anywhere else now holds for `develop` only.
- PhotoCraft joins the apps the package can call. A machine without it cannot run `composite`, and the job says so.
- No photograph, layered file or steps file from a project enters this repo.
