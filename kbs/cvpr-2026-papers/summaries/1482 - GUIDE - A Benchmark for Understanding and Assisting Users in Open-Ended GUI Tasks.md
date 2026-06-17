---
doc_type: short
full_text: sources/1482 - GUIDE - A Benchmark for Understanding and Assisting Users in Open-Ended GUI Tasks.md
---

# 1482. GUIDE: A Benchmark for Understanding and Assisting Users in Open-Ended GUI Tasks

**Source type:** CVPR 2026 accepted paper
**Paper title:** GUIDE: A Benchmark for Understanding and Assisting Users in Open-Ended GUI Tasks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_GUIDE_A_Benchmark_for_Understanding_and_Assisting_Users_in_Open-Ended_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_GUIDE_A_Benchmark_for_Understanding_and_Assisting_Users_in_Open-Ended_CVPR_2026_paper.pdf

## Abstract-backed summary

Graphical User Interface (GUI) agents have the potential to assist users in interacting with complex
software (e.g., PowerPoint, Photoshop). While prior research has primarily focused on automating
user actions through clicks and keystrokes, this paradigm overlooks human intention, where users
value the ability to explore, iterate, and refine their ideas while maintaining agency. To move
beyond automation and toward collaboration, GUI agents must understand what users are doing and why.
We introduce GUIDE (GUI User Intent Detection Evaluation), a benchmark that evaluates AI models on
their ability to perceive user behavior, infer intent, and provide assistance in open-ended GUI
tasks. GUIDE consists of 67.5 hours of screen recordings from 120 novice user demonstrations with
think-aloud narrations, across 10 software. GUIDE defines three tasks--(i) Behavior State Detection,
(ii) Intent Prediction, and (iii) Help Prediction that test a model's ability to recognize behavior
state, reason about goals, and decide when and how to help. Evaluations across eight
state-of-the-art multimodal models reveal that all models struggled, achieving only 44.6% and 55.0%
accuracy on behavior state and help prediction. However, providing user context significantly
improved the performance, raising help prediction by up to 50.2pp, highlighting the critical role of
structured user understanding in effective assistance. Our dataset is available at
https://guide-bench.github.io.

## Key concepts

- [[concepts/computer-using-agents|Computer-Using Agents]]
- [[concepts/gui-agents|GUI Agents]]

## Source note

- [[sources/1482 - GUIDE - A Benchmark for Understanding and Assisting Users in Open-Ended GUI Tasks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Saelyne, Yu, Jaesang, Peng, Yi-Hao, Lin, Kevin Qinghong, Cho, Jae Won, Song, Yale, Kim, Juho

