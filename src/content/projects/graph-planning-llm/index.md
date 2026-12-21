---
title: "Graph-based Planning System for LLMs"
description: "A graph neural network that retrieves structured plans to improve LLM reasoning on multi-hop question answering."
date: "Sep 01 2024"
tags: ["PyTorch", "GNNs", "LLMs"]
image: "/projects/graph-planning-llm.png"
paperURL: "https://lrec.elra.info/lrec2026-main-414"
---

A research project (in collaboration with Meta AI) on improving the planning and
long-horizon reasoning of large language models.

I trained a text encoder together with a Graph Neural Network (GNN) in PyTorch to
retrieve graph-structured plans, which the LLM then uses to reason over multi-hop
question-answering tasks. Grounding generation in an explicit, retrieved plan
improves complex reasoning compared to free-form prompting.

Related work on reasoning graphs was published at LREC 2026 as
[Reasoning Graph-Structured Question Answering](https://lrec.elra.info/lrec2026-main-414).
The image above is adapted from Figure 1 of that paper.
