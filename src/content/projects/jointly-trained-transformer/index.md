---
title: "Understanding Movie Questions"
description: "One small transformer, trained from scratch, that spots the movie or person in a question and works out what is being asked."
date: "Feb 20 2024"
order: 3
repoURL: "https://github.com/samyak24jain/jointly-trained-transformer"
image: "/projects/jointly-trained-transformer.svg"
---

Take a question like "who directed the music in gone with the wind". To answer it,
a system has to know that "gone with the wind" is a movie, and that the question is
about who made the music.

Those are usually two separate models. I trained one transformer from scratch to do
both at the same time. The two tasks share the same encoder, each has its own small
output layer, and the model learns from both errors together.
