---
title: "Graph-based Planning System for LLMs"
description: "Language models often lose the thread on questions that take several steps. I trained a graph neural network that finds a plan for the model to follow before it answers."
date: "Sep 01 2024"
image: "/projects/graph-planning-llm.png"
paperURL: "https://lrec.elra.info/lrec2026-main-414"
---

Language models often lose the thread on questions that take several steps to
answer. In this research project with Meta AI, I looked at whether giving the
model a plan first would help.

I trained a text encoder and a graph neural network together to find a plan,
stored as a graph, that fits the question. The model then follows that plan while
it reasons. This worked better on complex questions than letting it reason
freely.

Related work on reasoning graphs was published at LREC 2026 as
[Reasoning Graph-Structured Question Answering](https://lrec.elra.info/lrec2026-main-414).
The image above is adapted from Figure 1 of that paper.
