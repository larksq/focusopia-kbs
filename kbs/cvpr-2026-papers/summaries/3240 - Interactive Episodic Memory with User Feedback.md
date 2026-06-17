---
doc_type: short
full_text: sources/3240 - Interactive Episodic Memory with User Feedback.md
---

# 3240. Interactive Episodic Memory with User Feedback

**Source type:** CVPR 2026 accepted paper
**Paper title:** Interactive Episodic Memory with User Feedback
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Subedi_Interactive_Episodic_Memory_with_User_Feedback_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Subedi_Interactive_Episodic_Memory_with_User_Feedback_CVPR_2026_paper.pdf

## Abstract-backed summary

In episodic memory with natural language queries (EM-NLQ), a user may ask a question (e.g., "Where
did I place the mug?") that requires searching a long egocentric video, captured from the user's
perspective, to find the moment that answers it. However, queries can be ambiguous or incomplete,
leading to incorrect responses. Current methods ignore this key aspect and address EM-NLQ in a
one-shot setup, limiting their applicability in real-world scenarios. In this work, we address this
gap and introduce the Episodic Memory with Questions and Feedback task (EM-QnF). Here, the user can
provide feedback on the model's initial prediction or add more information (e.g., "Before this. I'm
looking for the big blue mug not the white one"), helping the model refine its predictions
interactively. To this end, we collect datasets for feedback-based interaction and propose a
lightweight training scheme that avoids expensive sequential optimization. We also introduce a
plug-and-play Feedback ALignment Module (FALM) that enables existing EM-NLQ models to incorporate
user feedback effectively. Our approach significantly improves over the state of the art on three
challenging benchmarks and is better than or competitive with commercial large vision-language
models while remaining efficient. Evaluation with human-generated feedback shows that it generalizes
well to real-world scenarios.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3240 - Interactive Episodic Memory with User Feedback]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Subedi, Nikesh, Bazzani, Loris, Al-Halah, Ziad

