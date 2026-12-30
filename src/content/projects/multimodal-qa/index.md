---
title: "Closed-Domain Multimodal QA"
description: "In technical documents, the answer is often in a chart or a table. With Bosch Research, I fine-tuned vision-language models to read them, improving results on multi-step questions by 12.4%."
date: "Jun 01 2024"
image: "/projects/multimodal-qa.png"
---

In technical documents, the answer you need is often in a chart or a table, not
in the text. I worked with Bosch Research on a system that can read those and
answer questions about them.

I fine-tuned three vision-language models (Phi-3-vision, Idefics2 and LLaVA-NeXT)
with LoRA, which trains only a small part of each model. The final system improved
results on multi-step questions about technical graphs and tables by 12.4%.
