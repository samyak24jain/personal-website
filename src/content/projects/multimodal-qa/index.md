---
title: "Closed-Domain Multimodal QA"
description: "With Bosch Research, I trained vision-language models to answer hard questions about charts and tables by splitting them into smaller ones."
date: "Jun 01 2024"
order: 9
image: "/projects/multimodal-qa.svg"
---

In technical documents, the answer you need is often in a chart or a table, not
in the text, and one question can need several looks at the chart.

I worked on this with Bosch Research and a research group at UC Santa Cruz. Our
approach was to let two models talk. A language model asks a vision model small
questions about the picture, one at a time, until it knows enough to answer. It
builds on [inner monologue](https://arxiv.org/abs/2308.09970), a method the UC
Santa Cruz group published at AAAI 2024.

I fine-tuned the vision models (LLaVA, Idefics2 and Phi-3-vision) with LoRA, which
improved results on multi-step questions by 12.4%. I also worked on the
reinforcement learning step that teaches the language model to ask better
questions.
