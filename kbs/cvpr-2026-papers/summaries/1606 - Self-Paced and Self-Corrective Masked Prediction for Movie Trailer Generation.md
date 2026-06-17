---
doc_type: short
full_text: sources/1606 - Self-Paced and Self-Corrective Masked Prediction for Movie Trailer Generation.md
---

# 1606. Self-Paced and Self-Corrective Masked Prediction for Movie Trailer Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Self-Paced and Self-Corrective Masked Prediction for Movie Trailer Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Self-Paced_and_Self-Corrective_Masked_Prediction_for_Movie_Trailer_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Self-Paced_and_Self-Corrective_Masked_Prediction_for_Movie_Trailer_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

As a challenging video editing task, movie trailer generation involves selecting and reorganizing
movie shots to create engaging trailers. Currently, most existing automatic trailer generation
methods employ a "selection-then-ranking" paradigm (i.e., first selecting key shots and then ranking
them), which suffers from inevitable error propagation and limits the quality of the generated
trailers. Beyond this paradigm, we propose a new self-paced and self-corrective masked prediction
method called SSMP, which achieves state-of-the-art results in automatic trailer generation via
bi-directional contextual modeling and progressive self-correction. In particular, SSMP trains a
Transformer encoder that takes the movie shot sequences as prompts and generates corresponding
trailer shot sequences accordingly. The model is trained via masked prediction, reconstructing each
trailer shot sequence from its randomly masked counterpart. The mask ratio is self-paced, allowing
the task difficulty to adapt to the model and thereby improving model performance.When generating a
movie trailer, the model fills the shot positions with high confidence at each step and re-masks the
remaining positions for the next prediction, forming a progressive self-correction mechanism that is
analogous to how human editors work. Both quantitative results and user studies demonstrate the
superiority of SSMP in comparison to existing automatic movie trailer generation methods. Demo and
code are available at: https://github.com/Dixin-Lab/SSMP.

## Key concepts

- [[concepts/video-editing|Video Editing]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1606 - Self-Paced and Self-Corrective Masked Prediction for Movie Trailer Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Sidan, Xu, Hongteng, Luo, Dixin

