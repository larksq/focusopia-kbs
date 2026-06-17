---
doc_type: source
venue: CVPR 2026
paper_index: 140
---

# 0140. Exposing and Evaluating Hallucinations for GUI Grounding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Exposing_and_Evaluating_Hallucinations_for_GUI_Grounding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Exposing_and_Evaluating_Hallucinations_for_GUI_Grounding_CVPR_2026_paper.pdf
- Authors: Zhang, Zicheng, Jing, Hongyi, Lv, Rui, Fang, Shuo, Zhu, Shiai, Wang, Junying, Li, Chunyi, Liu, Xiaohong, Ma, Chenguang, Zhai, Guangtao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0140 - Exposing and Evaluating Hallucinations for GUI Grounding]]

## Concepts

- [[concepts/computer-using-agents|Computer-Using Agents]]
- [[concepts/gui-grounding|GUI Grounding]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

Existing GUI benchmarks primarily focus on evaluating models' comprehensive capabilities but largely
overlook hallucination phenomena in grounding tasks, which are crucial to the reliability of GUI
understanding. In this work, we expose two major types of hallucinations in GUI grounding: 1)
Confusion Hallucination, where distractor elements are mistakenly selected, and 2) Fabricated
Hallucination, where nonexistent elements are hallucinated with plausible coordinates. To
systematically investigate their origins, we introduce GUI-HalluBench, a benchmark comprising two
complementary subsets: a parsing subset for assessing structural representation of GUI elements and
a hallucination subset for measuring grounding robustness under challenging conditions. This design
allows us to associate hallucination patterns with deficiencies in prerequisite abilities: parsing
errors are closely tied to both fabricated and confusion hallucinations. Experiments on
state-of-the-art models confirm these connections, offering new insights into the root causes of
hallucinations and guiding the development of more reliable GUI understanding tools.

