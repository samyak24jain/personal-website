---
title: "Graph-based Planning System for LLMs"
description: "With Meta AI, I trained a graph neural network that gives a language model a plan to follow on questions that take several steps."
date: "Sep 01 2024"
order: 1
image: "/projects/graph-planning-llm.png"
paperURL: "https://aclanthology.org/2026.lrec-1.414/"
---

Language models often lose the thread on questions that take several steps to
answer. In this research project with Meta AI, I looked at whether giving the
model a plan first would help.

I trained a text encoder and a graph neural network together to find a plan,
stored as a graph, that fits the question. The model then follows that plan while
it reasons. This worked better on complex questions than letting it reason
freely.

Related work on reasoning graphs was published at LREC 2026 as
[Reasoning Graph-Structured Question Answering](https://aclanthology.org/2026.lrec-1.414/).
The image above is adapted from Figure 1 of that paper.
