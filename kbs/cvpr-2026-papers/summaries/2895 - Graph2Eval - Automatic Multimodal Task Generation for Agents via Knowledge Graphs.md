---
doc_type: short
full_text: sources/2895 - Graph2Eval - Automatic Multimodal Task Generation for Agents via Knowledge Graphs.md
---

# 2895. Graph2Eval: Automatic Multimodal Task Generation for Agents via Knowledge Graphs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Graph2Eval: Automatic Multimodal Task Generation for Agents via Knowledge Graphs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Graph2Eval_Automatic_Multimodal_Task_Generation_for_Agents_via_Knowledge_Graphs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Graph2Eval_Automatic_Multimodal_Task_Generation_for_Agents_via_Knowledge_Graphs_CVPR_2026_paper.pdf

## Abstract-backed summary

As multimodal LLM-driven agents advance in autonomy and generalization, traditional static datasets
face inherent scalability limitations and are insufficient for fully assessing their capabilities in
increasingly complex and diverse tasks. Existing studies have attempted to generate agent tasks
using LLMs, but due to the inherent hallucinations of LLMs and the lack of internal data
relationship modeling, these tasks often exhibit semantic inconsistencies and solvability issues. To
address these challenges, we introduce Graph2Eval, a knowledge-graph-driven framework for automated,
scalable, and semantically grounded agent task generation. At its core, Graph2Eval leverages a
knowledge graph built from heterogeneous external data sources as a structured task space,
generating multimodal agent tasks through subgraph sampling and task construction guided by task
templates and meta-path strategies. To further ensure task reliability, a multi-stage filtering
pipeline based on node reachability analysis, LLM scoring, and similarity analysis ensures the
diversity and solvability of the generated tasks. By unifying both RAG Agent and Web Agent
scenarios, Graph2Eval enables efficient generation of multimodal document understanding tasks and
multi-step web interaction tasks. We instantiate the framework with Graph2Eval-Bench, a curated
dataset of 1,319 tasks spanning document understanding and web interaction scenarios. Extensive
experiments show that, on average, Graph2Eval improves task semantic consistency by 20% and
solvability by 17% over baselines, while Graph2Eval-Bench effectively distinguishes agent
performance, offering a new perspective on automated agent evaluation.

## Key concepts

- [[concepts/document-intelligence|Document Intelligence]]
- [[concepts/document-understanding|Document Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2895 - Graph2Eval - Automatic Multimodal Task Generation for Agents via Knowledge Graphs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Yurun, Hu, Xueyu, Liu, Yuhan, Wang, Ziqi, Liao, Zeyi, Chen, Lin, Wei, Feng, Qian, Yuxi, Zheng, Bo, Yin, Keting, Zhang, Shengyu

