---
doc_type: short
full_text: sources/2269 - Visual Grounding for Object Questions.md
---

# 2269. Visual Grounding for Object Questions

**Source type:** CVPR 2026 accepted paper
**Paper title:** Visual Grounding for Object Questions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Everaert_Visual_Grounding_for_Object_Questions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Everaert_Visual_Grounding_for_Object_Questions_CVPR_2026_paper.pdf

## Abstract-backed summary

Current visual grounding research remains limited for practical applications, because existing
techniques primarily focus on direct visual queriesCurrent visual grounding research remains limited
for practical applications, because existing tasks primarily focus on direct visual queries (e.g.,
"find the red car") or reading visible text (e.g., "what is the title of this book?"), rather than
supporting general questions about objects (e.g., "how comfortable are these earbuds?"). We
introduce the novel problem of Visual Grounding for Object Questions (VGOQ). Unlike previous tasks
that ground only what is directly visible in images, VGOQ handles open-ended general questions about
objects, including concepts such as ease and comfort of use, and aims to identify visual evidence or
context that would support an answer. This unexplored problem has immediate practical value,
particularly in designing and optimizing product imagery in e-commerce stores. As initial steps
toward this task, we develop two automated data generation techniques, which serve to train a
lightweight visual grounding model, and to evaluate visual grounding approaches on the resulting
synthetic benchmarks, ABO-VGOQ and VizWiz-VGOQ. Our results provide initial evidence that VGOQ
represents a meaningful research direction: current SoTA visual grounding performance decreases from
52% gIoU to 37% gIoU when questions are rephrased from visual questions (segmentation of the answer)
to general object questions (segmentation of visual evidence). On our new benchmarks, our
lightweight model outperforms prior models while being much smaller. Project page:
https://martin-ev.github.io/vgoq.

## Key concepts

- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/2269 - Visual Grounding for Object Questions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Everaert, Martin Nicolas, Liu, Xiruo, Takeda, Hiroyuki, Bala, Raja, Yadav, Vivek, Narayanan, Vidya

