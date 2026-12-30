---
title: "Typing Your Way to Less Thinking"
description: "A small experiment on whether an effort line typed into the prompt changes how much a model thinks. Asking for less worked, asking for more didn't."
date: "Dec 30 2026"
order: 5
repoURL: "https://github.com/samyak24jain/effort-injection"
image: "/projects/effort-injection.svg"
---

In some models, the reasoning effort setting is just a line of text added to the
prompt. I wanted to see what happens if you type that line yourself.

I set the effort one way in the API, typed the opposite in the prompt, and counted
how many reasoning tokens Inkling 2 Mini used on 30 competition math problems.
Asking for less cut the thinking almost in half. Asking for more made no clear
difference.

I wrote about it in
[I tried to trick Inkling 2 Mini into thinking harder](/blog/inkling-reasoning-effort).
The code and the numbers for every call are on GitHub.
