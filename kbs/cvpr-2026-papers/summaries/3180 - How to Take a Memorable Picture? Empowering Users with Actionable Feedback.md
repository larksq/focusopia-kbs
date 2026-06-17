---
doc_type: short
full_text: sources/3180 - How to Take a Memorable Picture? Empowering Users with Actionable Feedback.md
---

# 3180. How to Take a Memorable Picture? Empowering Users with Actionable Feedback

**Source type:** CVPR 2026 accepted paper
**Paper title:** How to Take a Memorable Picture? Empowering Users with Actionable Feedback
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Laiti_How_to_Take_a_Memorable_Picture_Empowering_Users_with_Actionable_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Laiti_How_to_Take_a_Memorable_Picture_Empowering_Users_with_Actionable_CVPR_2026_paper.pdf

## Abstract-backed summary

Image memorability, i.e., how likely an image is to be remembered, has traditionally been studied in
computer vision either as a passive prediction task, with models regressing a scalar score, or with
generative methods altering the visual input to boost the image likelihood of being remembered. Yet,
none of these paradigms supports users at capture time, when the crucial question is how to improve
a photo memorability. We introduce the task of **Mem**orability **Feed**back (**MemFeed**), where an
automated model should provide actionable, human-interpretable guidance to users with the goal to
enhance an image future recall. We also present **MemCoach**, the first approach designed to provide
concrete suggestions in natural language for memorability improvement (e.g., "emphasize facial
expression," "bring the subject forward"). Our method, based on Multimodal Large Language Models
(MLLMs), is training-free and employs a teacher-student steering strategy, aligning the model
internal activations toward more memorable patterns learned from a teacher model progressing along
least-to-most memorable samples. To enable systematic evaluation on this novel task, we further
introduce **MemBench**, a new benchmark featuring sequence-aligned photoshoots with annotated
memorability scores. Our experiments, considering multiple MLLMs, demonstrate the effectiveness of
MemCoach, showing consistently improved performance over several zero-shot models. The results
indicate that memorability can not only be predicted but also taught and instructed, shifting the
focus from mere prediction to actionable feedback for human creators. Dataset and code will be
publicly released upon publication.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3180 - How to Take a Memorable Picture? Empowering Users with Actionable Feedback]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Laiti, Francesco, Talon, Davide, Staiano, Jacopo, Ricci, Elisa

