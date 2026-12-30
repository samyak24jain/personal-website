---
title: "Ask Your Documents"
description: "Ask a question about your own documents. It finds the right passages first, then an open model answers from them."
date: "Mar 14 2024"
order: 4
repoURL: "https://github.com/samyak24jain/RAG-LangChain-QA"
image: "/projects/rag-langchain-qa.svg"
---

This answers questions about your own documents, using what the documents say
instead of what the model happens to remember.

It splits the documents into passages and indexes them with FAISS. When you ask
something, it pulls up the closest passages and hands them to Google's FLAN-T5,
which writes the answer. LangChain ties the steps together.
